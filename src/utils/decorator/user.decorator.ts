import { createParamDecorator } from "@nestjs/common";

export const User = createParamDecorator(
  (_, ctx) => ctx.switchToHttp().getRequest().user,
);
