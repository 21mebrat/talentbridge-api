export enum FileDriver {
    LOCAL = "local",
    CLOUD = "cloud"
}
export type FileConfig = {
fileDriver:FileDriver,
cloudName:string,
apiKey:string,
secret:string,
folder:string,
maxFileSize:number,
}