export class CreateMessageDto {
     userID: number
    title : string
    TOuser : number
    message : string
    status : 'Read' | 'not read'
}
