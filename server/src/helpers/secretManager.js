import NodeCache from "node-cache";
import awsPkg from "aws-sdk";
const { SecretsManager } = awsPkg;
import polly from "polly-js";

export const maintenance_mode_message = true;

const myCache = new NodeCache({ stdTTL: 100, checkperiod: 120 });

const GetSecret= async (
  secretName,
  useCache = true,
  cacheKey = "", // Default to an empty string
  cacheTtlSeconds = 3600
) => {
  console.log(myCache.getStats());
  let SecretsManagerClient = new SecretsManager({
    region: "ap-southeast-1",
  });

  const SecretsManagerResult = await SecretsManagerClient.getSecretValue({
    SecretId: secretName,
  }).promise();

  const SecretsManagerResponse = JSON.parse(SecretsManagerResult.SecretString);
  const { clsa_key, clsa_secret } = SecretsManagerResponse;

  console.log("secret from manager", clsa_key, clsa_secret);

  let secret = "";
  let _cacheKey = cacheKey ? `${secretName}_${cacheKey}` : secretName; // Genera                                                                                                             te a cache key

  if (useCache) {
    // Check if the cache key exists in the cache
    const isExist = myCache.get(_cacheKey);
      console.log("isExist",isExist)
    if (isExist) {
      console.log("Cache hit!");
      return isExist;
    }
  }

    const retry = polly()
    .handle((err) => {
      console.log(err);
      return true; // Retry on any exception
    })
    .waitAndRetry(3, (retryAttempt) => {
      return Math.pow(2, retryAttempt) * 1000; // Exponential backoff in milliseconds
    });

  // Retry logic
  let response;
  try {
    await retry.async(async ()=>{
      response = await SecretsManagerClient.getSecretValue({
        SecretId: secretName,
        VersionStage: "AWSCURRENT",
      }).promise();
    })
    console.log(response);
  } catch (error) {
    console.error("Error fetching secret:", error);
  }

  if (response.SecretString != null) {
    secret = response.SecretString;
    myCache.set(_cacheKey, secret, cacheTtlSeconds);
  } else {
    secret = response.SecretString.toString();
    myCache.set(_cacheKey, secret, cacheTtlSeconds);
    console.log("Secret stored in cache");
  }
  console.log(myCache.getStats())
  return secret.SecretString;
};

export default GetSecret;
