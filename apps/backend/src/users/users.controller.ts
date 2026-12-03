import { Controller, Get } from "@nestjs/common";

@Controller('users')
export class UserController {
    @Get('session')
    getSession() {
        return {}
    }
}