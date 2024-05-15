import express from "express";
import fs from "fs";
import path from "path";
import axios from "axios";
import https from "https";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import moment from 'moment';
import auth from "./modules/middleware/auth.js";
import authToken from "./modules/middleware/auth.js";
import winston, { exceptions } from "winston";
import { customMorganStream,logger } from "./logger.js";
import fn from "./helpers/functions.js"
import GetSecret from "./helpers/secretManager.js";

import enrichmentRoutes  from "./modules/enrichment/enrichment.routes.js"
import projectRoutes from "./modules/projects/projects.routes.js"
import authRoutes from "./modules/auth/auth.route.js"
import routeConnector from "./modules/common/routeConnector.js"
dotenv.config();
const localhost = "127.0.0.1";
const hostServer = "10.30.99.160";

process.env["NODE_TLS_REJECT_UNAUTHORIZED"] = "0";
const app = express();
app.use(express.json());
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// const testPath = "/data/AppLogs/Node/Niya"
const localPath = "D:/Ecommerce-react/NiyaV2_UI/server/src"
const logDirectory = path.join(localPath, 'logs');
const ROOT_DIR = path.resolve(__dirname, '..');
const CLIENT_BUILD_DIR = "D:/Ecommerce-react/NiyaV2_UI/client/src/"
// console.log("find path",path.join(ROOT_DIR,"index.html"),path.join( CLIENT_BUILD_DIR, "index.html"));
const devENV = dotenv.config({path: `${__dirname}/config/dev.env`}) || "DEVELOPMENT"


// if (process.env.SERVE_FILE !== "N") {
//   const dirname = "/var/www/html/build/"
//   const CLIENT_BUILD_DIR = fn.isNodeEnvLocal()
//     ? "../../client/build"
//     :  "client" ;
//   app.get("/", async (req, res) => {
//     res.sendFile(path.join( CLIENT_BUILD_DIR, "index.html"));
//   });

//   app.use(express.static(path.join(CLIENT_BUILD_DIR)));

//   app.get("/*", async (req, res) => {
//     res.sendFile(path.join(CLIENT_BUILD_DIR, "index.html"));
//   });
// }



const PORT = 4000
// console.log(devENV.parsed.NODE_ENV, process.env.NODE_ENV, process.env.PORT)

const httpsAgents = new https.Agent({ rejectUnauthorized: false });

// setup the log File
const loggers = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({dirname: logDirectory, filename:  getLogFileName(), })
  ]
})

const exceptionLogger = winston.createLogger({
  level: 'error', // Logging level for exceptions
  format: winston.format.json(), // Log format (JSON)
  transports: [
    new winston.transports.File({ filename: logDirectory }) // Log exceptions to a separate file
  ],
});

app.use((req, res, next)=>{
  if (!fs.existsSync(logDirectory)) {
    fs.mkdirSync(logDirectory);
  }
  loggers.info('API request received',{path: req.path, method: req.method})
  next()
})
function getLogFileName() {
  const currentDate = moment().format('YYYY-MM-DD');
  return `access-${currentDate}.log`;
}

const accessLogStream = fs.createWriteStream(path.join(logDirectory,getLogFileName()),{flags: 'a'})
accessLogStream.on('error',(err)=>{
  console.error('Error writing to access log:', err)
})

const customMorganStrea = {
  write: (message) => {
    accessLogStream.write(message);
  },
  exceptions: (err)=>{
    accessLogStream.write('Exception occurred: ' + err.stack + '\n')
    exceptionLogger.error(`Exception: ${err.stack} + \n'`)
  }
};
  // loggers.info("this is an informational log message")

// app.use(morgan("dev"));
app.use(morgan('combined',{"stream": customMorganStrea}))
// const allowedOrigins = ['http://localhost:4000',"https://niya-api-uat.cma-cgm.com"]
// Development
// app.use(cors({ origin: true }));
// DEV Server
app.use(cors());
// app.use(authToken)

// connect route with the server path
// projects route
// app.use("/api/projects",projectRoutes);
// enrichment route
app.use("/api",routeConnector);
// auth routes
// app.use("/api/auth",authRoutes);
// parthers route


app.get("/apis", async (req, res) => {
  // logger.info('API request received',{path: req.path, method: req.method})
  try {
    const response = await axios.post(
      "https://auth-pre.cma-cgm.com/as/token.oauth2",
      req.body,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },

        // httpsAgent: httpsAgents,
      }
    );
    console.log("response",response)
  // logger.info('API response sent', { statusCode: res.statusCode });
    res.status(200).json("token", req);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

const retrieverAuthToken = async (req, res, next) => {
  let credientals = {
    grant_type: "client_credentials",

    client_id: "beapp-niya",

    client_secret: "pZOPkjV9zZwrvoghrq7rLwQlrK0pb7X1oX3NDI53VDlIjEWCZG5OFS9GOiFEPO47JY",

    scope: "customerprofile:read:fe customerpayment:read:be niyaemail:read:be niyaemail:write:be niyaecustomers:read:be niyaecustomers:write:be",
  };

  try {
    const apiResponse = await axios.post(
      "https://auth-pre.cma-cgm.com/as/token.oauth2",
      credientals,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        // httpsAgent: httpsAgents,
      }
    );
    return apiResponse.data;
  } catch (error) {
    return "can't fetch";
  }
};

/*
GET roadmap map by id
*/
app.get("/api/projects/roadmaps/show/:id", async (req, res) => {
  try {
    const response = await retrieverAuthToken();
    try {
      const authToken =
        "eyJhbGciOiJSUzI1NiIsImtpZCI6InNpZ25pbmctYXV0aC1wcmUtMjAyMiIsIng1dCI6Illyc0tYanAxeW56OWhLVEc1TmVsTUw3Qk96MCIsInBpLmF0bSI6IjIifQ.eyJzY29wZSI6WyJuaXlhZW1haWw6cmVhZDpiZSIsImN1c3RvbWVycGF5bWVudDpyZWFkOmJlIiwibml5YWVtYWlsOndyaXRlOmJlIiwiY3VzdG9tZXJwcm9maWxlOnJlYWQ6ZmUiXSwiY2xpZW50X2lkIjoiYmVhcHAtbml5YSIsImV4cCI6MTY4ODczNjU0M30.ekHG5qFZlvPV-_4Hgc_zHSOn0HHtJzd8xSwYXLvvt8tQ3vCXVuDgS_d94rA8-aTf6VfKoqQIuvD-d1qNk19FQk9nvql8jDuqYO-6sqNuTvCuysjsZ01jFQz5s47CH7hrxV9ZxXIWC29a8CAVvZdtmc7n5--5ntfwWoRV5lZFT18Mm4U-kgQgPW-DkgFLM-_ZermcANbn-5ZkbtqP9E173wyXZ950KqP6829c6XxlTeuAN94dxWxLlrCZ83sIz6dgTRZsJvMnLhn36AMIGN-OpD6bHYs7gNWBwVqJ01wTu7jsoB18YsLPk3xugg0ir8TXwsWycWqfXMaXjhaUccrW7A";
      const apiResponse = await axios.get(
        `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/${req.params.id}`,
        {
          headers: {
            //   Authorization: `Bearer ${response.access_token}`,
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${response.access_token}`,
          },
        },
        {
          httpsAgent: { rejectUnauthorized: false },
        }
      );
      console.log(apiResponse)
      res.status(200).json(apiResponse.data);
    } catch (error) {
      res.status(400).json(error);
    }
  } catch (error) {
    res.status(500).json(error);
  }
});

/*
GET get roadmap comments
*/
app.get("/api/projects/roadmaps/comments/:id", async (req, res) => {
  try {
    const response = await retrieverAuthToken();
    try {
      const apiResponse = await axios.get(
        `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/${req.params.id}/comments`,
        {
          headers: {
            "Content-Type": "applicatoin/x-www-form-urlencoded",
            Authorization: `Bearer ${response.access_token}`,
            range: req.headers.range,
          },
        },
        {
          httpsAgents: { rejectUnauthorized: false },
        }
      );
      //  200 - data completed
      //  206 - data still pending
      res.status(apiResponse.status).json(apiResponse.data);
    } catch (error) {
      console.log(error);
    }
  } catch (error) {
    console.log(error);
  }
});

// add roadmap comments
app.post("/api/roadmaps/comments", async (req, res) => {
  const comments = req.body;
  try {
    const response = await retrieverAuthToken();
    try {
      const apiResponse = await axios
        .post(
          `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/comments`,
          comments,
          {
            headers: {
              "Content-Type": "application/json",
              // 'Accept':"application/json-patch+json",
              Authorization: `Bearer ${response.access_token}`,
            },
          }
        )
        .then((response) => {
          res.status(response.status).json(response.data);
        });
    } catch (error) {
      console.log(error);
    }
  } catch (error) {
    console.log(error);
  }
});

// edit roadmap comments
app.patch("/api/projects/roadmaps/comments/:id", async (req, res) => {
  const editComment = req.body;
  try {
    const response = await retrieverAuthToken();
    try {
      const apiResponse = await axios
        .patch(
          `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/comments/${req.params.id}`,
          editComment,
          {
            headers: {
              "Content-Type": "application/json",
              // 'Accept':"application/json-patch+json",
              Authorization: `Bearer ${response.access_token}`,
            },
          },
          {
            httpsAgents: { rejectUnauthorized: false },
          }
        )
        .then((response) => {
          res.status(response.status).json(response.data);
        });
    } catch (error) {
      // console.log("err");
    }
  } catch (error) {
    // console.log("errs");
  }
});
// extend roadmap
app.patch("/api/roadmaps/extends/:id", async (req, res) => {
  const editbody = req.body;
  try {
    const response = await retrieverAuthToken();
    try {
      const authResponse = await axios
        .patch(
          `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/extends/${req.params.id}`,
          editbody,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${response.access_token}`,
            },
          },
          {
            httpsAgents: { rejectUnauthorized: false },
          }
        )
        .then((response) => {
          res.status(response.status).json(response.data);
        });
    } catch (error) {
      // console.log("proxy err", error.response);
      res.status(error.response.status).json(error.response.data.error)
    }
  } catch (error) {
    // console.log("proxy", error);
  }
});

// update roadmap status
app.patch("/api/roadmaps/status/:id",auth, async (req, res) => {
  const updateBody = req.body;
  // console.log(updateBody)
  try {
    const response = await retrieverAuthToken();
    // console.log(req.access_token,req.token_type)
    try {
      const updateResponse = await axios
        .patch(
          `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/statuses/${req.params.id}`,
          updateBody,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${response.access_token}`,
            },
          },
          {
            httpsAgents: { rejectUnauthorized: false },
          }
        )
        .then((response) => {
          // console.log("api response",response.status, response.data)
          res.status(response.status).json(response.data);
        });
    } catch (error) {
      // console.log("proxy err",error.response.status, error.response.data.error);
      res.status(error.response.status).json({message: error.response.data.error})
      // res.status(error.response.status)
    }
  } catch (error) {
    // console.log("proxy", error.response);
  }
});


// on-hold roadmap status api
app.patch("/api/roadmaps/holds/:id",async(req,res)=>{
  const holdBody = req.body
  try {
    const response = await retrieverAuthToken();
    try {
      const holdResponse = await axios.patch(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/holds/${req.params.id}`,holdBody,
      {
          headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${response.access_token}`,
            },
      },
       {
            httpsAgents: { rejectUnauthorized: false },
          }
      ).then((response)=>{
        res.status(response.status).json(response.data)
      })  
    } catch (error) {
      //  console.log("onHolderr",error)
    }
  } catch (error) {
    // console.log("authResponse",error) 
  }
})

// cancelled roadmap status api
app.patch("/api/roadmaps/cancels/:id",async(req,res)=>{
  const cancelBody = req.body
  // console.log(cancelBody)
  try {
    const tokenResponse = await retrieverAuthToken();
    try {
      const cancelResponse = await axios.patch(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/cancels/${req.params.id}`,cancelBody,
      {
        headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${tokenResponse.access_token}`,
        },
      },
       {
            httpsAgents: { rejectUnauthorized: false },
        }
      ).then((response)=>{
        res.status(response.status).json(response.data)
      })  
    } catch (error) {
      //  console.log("cancel",error.response.data)
       res.status(error.response.status).json({message: error.response.data.error})
    }
  } catch (error) {
    // console.log("authResponse",error) 
  }
})


// Project List
  // type
app.get("/api/projects/types", async(req, res)=>{
  try {
   const tokenResponse = await retrieverAuthToken()
  //  console.log(tokenResponse)
   try {
     const apiProjectTypes = await axios.get("https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/types",{
      headers:{
        "Content-Type":"application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }).then((response)=>{
      // console.log("project list type", response.data)
      res.status(response.status).json(response.data)
     })
   } catch (error) {
      res.status(error.response.status)
   }
  } catch (error) {
  //  console.log("server token err",error) 
  }
})

// priorities : /api/projects/priorities
app.get("/api/projects/priorities", async(req, res)=>{
  try {
   const tokenResponse = await retrieverAuthToken()
   try {
     const apiProjectTypes = await axios.get("https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/priorities",{
      headers:{
        "Content-Type":"application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }).then((response)=>{
      // console.log("project list priorities", response.data)
      res.status(response.status).json(response.data)
     })
   } catch (error) {
      // console.log("api err",error)
      res.status(error.response.status)
   }
  } catch (error) {
  //  console.log("server token err",error) 
   res.status(500).json(error)
  }
})

// products
// app.get("/api/projects/products",async(req, res)=>{
//   try {
//     const tokenResponse = await retrieverAuthToken()
//    try {
//      const apiProjectTypes = await axios.get("https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/products",{
//       headers:{
//         "Content-Type":"application/json",
//         Authorization: `Bearer ${tokenResponse.access_token}`
//       }
//      },{
//       httpsAgents: {rejectUnauthorized: false}
//      }).then((response)=>{
//       res.status(response.status).json(response.data)
//      })
//    } catch (error) {
//       // console.log("api err",error)
//       res.status(error.response.status)
//    }
//   } catch (error) {
//   //  console.log("proxy err",error) 
//    res.status(500).json(error)
//   }
// })

// channels
app.get("/api/projects/channels",async(req, res)=>{
   try {
    const tokenResponse = await retrieverAuthToken()
   try {
     const apiProjectTypes = await axios.get("https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/channels",{
      headers:{
        "Content-Type":"application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }).then((response)=>{
      res.status(response.status).json(response.data)
     })
   } catch (error) {
      // console.log("api err",error)
      res.status(error.response.status)
   }
  } catch (error) {
  //  console.log("proxy err",error) 
  }
})

// // project Status
// app.get("/api/projects/statuses",async(req, res)=>{
//    try {
//     // const tokenResponse = await retrieverAuthToken()
//    try {
//      const apiProjectTypes = await axios.get("https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/statuses",{
//       headers:{
//         "Content-Type":"application/json",
//         // Authorization: `Bearer ${tokenResponse.access_token}`
//       }
//      },{
//       httpsAgents: {rejectUnauthorized: false}
//      }).then((response)=>{
//       res.status(response.status).json(response.data)
//      })
//    } catch (error) {
//       // console.log("api err",error)
//       res.status(error.response.status)
//    }
//   } catch (error) {
//   //  console.log("proxy err",error) 
//   }
// })


// roadmap status
app.get("/api/roadmaps/statuses",async(req, res)=>{
   try {
    const tokenResponse = await retrieverAuthToken()
   try {
     const apiProjectTypes = await axios.get("https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/statuses",{
      headers:{
        "Content-Type":"application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }).then((response)=>{
      res.status(response.status).json(response.data)
     })
   } catch (error) {
      // console.log("api err",error)
      res.status(error.response.status)
   }
  } catch (error) {
  //  console.log("proxy err",error) 
  }
})



// Project milestone
app.get("/api/projects/milestones",async(req, res)=>{
  try {
    const tokenResponse = await retrieverAuthToken()
    try {
      const apiProjectMilestone = await axios.get("https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/milestones",{
        headers:{
          "Content-Type":"application/json",
          Authorization: `Bearer ${tokenResponse.access_token}`
        },
        
      },{
        httpsAgents: {rejectUnauthorized: false}
      }).then((response)=>{
        res.status(response.status).json(response.data)
      })
    } catch (error) {
      // console.log("api err",error)
      res.status(error.response.status).json(error.data) 
    }
  } catch (error) {
      // console.log("proxy err",error)
  }
})

app.get("/api/projects/messagetypes",async(req, res)=>{
  try {
    const tokenResponse = await retrieverAuthToken()
    try {
      const apiProjectMessagetypes = await axios.get("https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/messagetypes",{
        headers:{
          "Content-Type":"application/json",
          Authorization: `Bearer ${tokenResponse.access_token}`
        },

      },{
        httpsAgents: {rejectUnauthorized: false}
      }).then((response)=>{
        res.status(response.status).json(response.data)
      })
    } catch (error) {
      // console.log("api err",error)
      res.status(error.response.status).json(error.data) 
    }
  } catch (error) {
      // console.log("proxy err",error)
  }
})

// weathers are not required temporary
// app.get('/api/projects/weathers',async (req, res)=>{
//   try {
//      const tokenResponse = await retrieverAuthToken()
//     try {
//       const apiProjectMessagetypes = await axios.get("https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/weathers",{
//         headers:{
//           "Content-Type":"application/json",
//           Authorization: `Bearer ${tokenResponse.access_token}`
//         },
//       },{
//         httpsAgents: {rejectUnauthorized: false}
//       }).then((response)=>{
//         res.status(response.status).json(response.data)
//       })
//     } catch (error) {
//       console.log("api err",error)
//       res.status(error.response.status).json(error.data) 
//     }
//   } catch (error) {
//     console.log("proxy err",error)
//   }
// })

// Partners and platform fitlers,
app.get('/api/platform/partners',async(req,res)=>{
  const query = req.query
  console.log("partner filter param",query)
  try {
    const tokenResponse = await retrieverAuthToken() 
    // console.log("token",tokenResponse)
    try {
    //  const PartnerFilter = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/partners?filter=${query.filter}&filterType=${query.filterType}`,
     const PartnerFilter = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/${query.filterType}/partners/${query.filter}`,
     {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }
     ).then((response)=>{
      console.log("response",response)
        res.status(response.status).json(response.data)
     })
    } catch (error) {
      console.log("err",error)
      res.status(error.response.status).json(error.data)
    }
  } catch (error) {
    // console.log("proxy err",error)
  }
})

// Carriers Details
app.get("/api/projects/carriers",async(req, res)=>{
  try {
    const tokenResponse = await retrieverAuthToken() 
    try {
       const carriersList = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/carriers`,
     {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }
     ).then((response)=>{
        res.status(response.status).json(response.data)
     })
    } catch (error) {
      res.status(error.response.status).json(error.data) 
    }
  } catch (error) {
  //  console.log("proxy err",error) 
  }
})


// Country details
app.get("/api/projects/countries",async(req, res)=>{
  try {
    const tokenResponse = await retrieverAuthToken() 
    try {
       const countryList = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/countries`,
     {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }
     ).then((response)=>{
        res.status(response.status).json(response.data)
     })
    } catch (error) {
      res.status(error.response.status).json(error.data) 
    }
  } catch (error) {
  //  console.log("proxy err",error) 
  }
})


// Channel Type
app.get('/api/projects/channels/types',async (req, res)=>{
   try {
    const tokenResponse = await retrieverAuthToken() 
    try {
       const channelType = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/channels/types`,
     {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }
     ).then((response)=>{
        res.status(response.status).json(response.data)
     })
    } catch (error) {
      res.status(error.response.status).json(error.data) 
    }
  } catch (error) {
  //  console.log("proxy err",error) 
  }
})

// create  form step2 project teams list
// app.get("/api/projects/teams",async (req, res)=>{
//   try {
//     const tokenResponse = await retrieverAuthToken() 
//     try {
//        const channelType = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/teams`,
//      {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${tokenResponse.access_token}`
//       }
//      },{
//       httpsAgents: {rejectUnauthorized: false}
//      }
//      ).then((response)=>{
//         res.status(response.status).json(response.data)
//      })
//     } catch (error) {
//       res.status(error.response.status).json(error.data) 
//     }
//   } catch (error) {
//   //  console.log("proxy err",error) 
//   }
// })

// create form step2 project integration types
app.get("/api/projects/integrations/types",async (req, res)=>{
  try {
    const tokenResponse = await retrieverAuthToken() 
    try {
       const channelType = await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/projects/integrations/types`,
     {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`
      }
     },{
      httpsAgents: {rejectUnauthorized: false}
     }
     ).then((response)=>{
        res.status(response.status).json(response.data)
     })
    } catch (error) {
      res.status(error.response.status).json(error.data) 
    }
  } catch (error) {
      // console.log("proxy err",error) 
      res.status(error.response.status).json(error.data) 
  }
})

// get products by Id
app.get("/api/projects/:id", async(req,res)=>{
  const roadmapId = req.params;
  const query = req.query;
  // console.log("roadmapId",roadmapId,query)
  const formatUrl = `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps/projects/${roadmapId.id}`;
  // console.log("formatURl",formatUrl)
  try {
   const tokenResponse = await retrieverAuthToken() 
   try {
     const apiProjectList = await axios.get(formatUrl,{
       range: 0-5,
       params: query,
       headers:{
         "Content-Type": "application/json",
         Authorization: `Bearer ${tokenResponse.access_token}`
        }
      },{
        httpsAgents: {rejectUnauthorized: false}
      }).then((response)=>{
        res.status(response.status).json(response.data)
      }) 
      console.log("token:",apiProjectList)
    } catch (error) {
      // console.log("api err",error) 
      res.status(error.response.status).json(error.data)
    }
  } catch (error) {
    // console.log("proxy err",error)
    res.status(500).json({ error: "An internal server error occurred." });
  }
})

// create roadmap products by id
app.post("/api/create/roadmaps",async (req, res)=>{
  const  formData = req.body
  try {
   const tokenResponse = await retrieverAuthToken() 
   try {
    await axios
        .post(
          `https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps`,
          formData,
          {
            headers: {
              "Content-Type": "application/json",
              // 'Accept':"application/json-patch+json",
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
          }
        )
        .then((response) => {
          res.status(response.status).json(response.data);
        });
     
   } catch (error) {
         res.status(error.response.status).json(error.data)
   }
  } catch (error) {
    // console.log("proxy err",error)
    res.status(500).json({ error: "An internal server error occurred." });
  }
})

// get all roadmap Details
app.get("/api/roadmaps",async(req, res)=>{
  // const query = {'userId': 1006,}
  const query = req.query 
  logger.info(`API Request middleware url: ${req.url} ,"query"`,req.query)
  // console.log("query", req.query,req.headers)
  // try {
   const tokenResponse = await retrieverAuthToken() 
  //  console.log(tokenResponse)
    try {
     const apiresult =  await axios.get(`https://niya-api-uat.cma-cgm.com/technical/ecustomers/v1/roadmaps`,{ 
      params: query, 
      headers:{
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenResponse.access_token}`,
         range: req.headers.range,
      }},{
        httpsAgents: {rejectUnauthorized: false}
    }).then((response)=>{
        // console.log("server response",req.url)
        if(response.status === 400){
          res.status(response.status).json(response.data);
        }
        
          res.status(response.status).json(response.data);
      })
    } catch (error) {
        // console.log("server",error)
        if(error.response){

          if(error.response.status === 400){
            res.status(400).json({"error": error.response.data.errors})
          }else if(error.response.status === 500){
            res.status(500).json({"error": "Error Occurred"})
          }
        }else{
            res.status(500).json({"error": "Error Occurred"})
        }
    }
 

  // } catch (error) {
  //      console.log("proxy err",error) 
  //     res.status(500).json({error: "Internal Server Error"})
  // }
})


app.get("/test", async (req, res) => {
  const response = await retrieverAuthToken();
  res.json(response);
});
let options = {
  key: fs.readFileSync(path.join(__dirname, "cert\\tls.key")),
  cert: fs.readFileSync(path.join(__dirname, "cert\\tls.crt")),
  ca: fs.readFileSync(path.join(__dirname, "cert\\tls.ca")),
};

https.createServer(options, app).listen(443, (req, res) => {
  console.log("https listening on 443");
});

app.listen(PORT, localhost, (req, res) => {
  console.log(`server listening on port ${PORT}`);
});
