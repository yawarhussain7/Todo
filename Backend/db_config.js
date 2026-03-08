import {MongoClient} from 'mongodb'

const URL="";
const DB_name = "Node-Project";
export const collectionName = "Todo"

const client = new MongoClient(URL);
export const connection = async()=>{
    const connect = await client.connect()
    return await connect.db(DB_name)
}

