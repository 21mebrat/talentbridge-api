import { DatabaseConfig } from "../database/config/database-config.type.js"
import { AppConfig } from "./app-config.type.js"

export type AllConfigType= {
    app:AppConfig,
    db:DatabaseConfig
}