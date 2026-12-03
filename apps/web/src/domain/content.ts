export type PageKind='home'|'catalog'|'category'|'product'|'search'|'about'|'contact'|'cart';
export interface MediaAsset{id:string;src:string;srcSet:Array<{src:string;width:number}>;width:number;height:number;alt:string;illustrative:boolean;rights:'licensed'|'client-authorized'|'placeholder';sourceUrl:string|null;credit:string|null}
export interface Offering{id:string;kind:'product'|'service';name:string;description:string;categoryId:string;imageId:string|null;price:number|null;featured:boolean;variants:string[]}
export interface SiteContent{
 business:{id:string;name:string;tagline:string;description:string;locale:string;currency:string;kind:'products'|'services'|'mixed';isDemo:boolean;address:string|null;phone:string|null;email:string|null;mapsUrl:string|null;whatsappValidation:{status:'unknown'|'valid'|'invalid';provider:'waha'|null;checkedAt:string|null;sourceUrl:string|null}};
 commerce:{mode:'showcase'|'whatsapp'|'ecommerce-demo';showPrices:boolean};motion:{enabled:boolean;intensity:'subtle'|'balanced'|'cinematic';parallax:boolean;smoothScroll:boolean};
 routing:Record<Exclude<PageKind,'home'>,string>;pages:PageKind[];sections:Array<'hero'|'categories'|'featured'|'editorial'|'faq'|'contact'|'newsletter'>;
 categories:Array<{id:string;name:string}>;offerings:Offering[];media:MediaAsset[];
 copy:{preview:string;skip:string;announcement:string;nav:Record<Exclude<PageKind,'home'>,string>;hero:{eyebrow:string;title:string;text:string;button:string;imageId:string|null;videoSrc:string;posterSrc:string;mediaLabel:string;sourceUrl:string;pauseLabel:string;playLabel:string};catalog:{title:string;eyebrow:string;featuredTitle:string;all:string;searchLabel:string;searchPlaceholder:string;categoryLabel:string;allCategories:string;empty:string};editorial:{eyebrow:string;title:string;text:string;button:string;imageId:string|null};faq:{title:string;items:Array<{q:string;a:string}>};contact:{title:string;text:string;unavailable:string;call:string;email:string;directions:string;whatsapp:string};newsletter:{title:string;text:string;button:string;result:string};cart:{title:string;demo:string;empty:string;add:string;added:string;remove:string;total:string;quantity:string;variant:string};actions:{detail:string;inquiry:string;back:string;priceOnRequest:string;illustrative:string;imageUnavailable:string;navigation:string};seo:{title:string;description:string}};
}
export interface RouteState{kind:PageKind;id?:string}
export interface CartLine{offeringId:string;variant:string;quantity:number}
export interface CartPort{read():CartLine[];write(lines:CartLine[]):void}
