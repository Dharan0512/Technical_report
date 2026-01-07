const env= process.env.REACT_APP_API_URL;

export const REDIRECTDOMAIN = new URL(env).host === "localhost:4000" ? "niya-uat.cma-cgm.com" : new URL(env).host 