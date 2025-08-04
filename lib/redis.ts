import Redis from "ioredis";

const redisUrL = "redis://localhost:6379"
const redis = new Redis(redisUrL)

export default redis;