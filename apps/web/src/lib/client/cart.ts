import{makeCartFactory}from'../../infra/factories/cart/cart.factory';export function makeCart(...args:Parameters<typeof makeCartFactory>){return makeCartFactory(...args).make()}
