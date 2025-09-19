import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Payload } from 'src/common/types/types';

export const CurrentUser = createParamDecorator(
  (
    data: keyof Payload | undefined,
    ctx: ExecutionContext,
  ): Payload | any => {
    const request = ctx.switchToHttp().getRequest();
    const user: Payload = request.user;
    // console.log('ℹ CurrentUser - request.user:', request.user); // Debug
    if (!user) {
      console.warn(
        '⚠ CurrentUser decorator - Aucun utilisateur trouvé dans la requête',
      );
    }

    return data ? user?.[data] : user;
  },
);
