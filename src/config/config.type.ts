import { AuthFacebookConfig } from "../auth-facebook/config/auth-facebook-config.type.js"
import { AuthGoogleConfig } from "../auth-google/config/auth-google-config.type.js"
import { AuthConfig } from "../auth/config/auth-config.type.js"
import { DatabaseConfig } from "../database/config/database-config.type.js"
import { FileConfig } from "../files/config/file-config.type.js"
import { MailConfig } from "../mail/config/mail-config.type.js"
import { AppConfig } from "./app-config.type.js"

export type AllConfigType= {
    app:AppConfig,
    database:DatabaseConfig,
    auth:AuthConfig,
    googleAuth:AuthGoogleConfig,
    facebookAuth:AuthFacebookConfig,
    mail:MailConfig,
    file:FileConfig
}