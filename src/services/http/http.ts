import ky, { KyRequest } from 'ky';

export const Client = ky.create({
   prefix: process.env.NEXT_PUBLIC_API_URL,
   hooks: {
      beforeRequest: [
         (req) => {
            const url = new URL(`${req.request.url}.json`);
            return new Request (url, req.request);
         }
      ]
   }
});
