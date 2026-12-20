import test from "node:test";
import assert from "node:assert/strict";
import {buildQuoteLink} from "./quote-widget.js";
const input = {name:"  Demo visitor  ",service:"Website redesign",details:"Cost & timing? ಕನ್ನಡ"};
test("normalizes the destination and encodes the full message",()=>{
 const link = new URL(buildQuoteLink("+91 12345 67890",input));
 assert.equal(link.origin,"https://wa.me");
 assert.equal(link.pathname,"/911234567890");
 assert.equal(link.searchParams.get("text"),"Hi, I'd like a quote.\nName: Demo visitor\nService: Website redesign\nDetails: Cost & timing? ಕನ್ನಡ");
});
test("rejects invalid recipients",()=>{
 for(const value of ["","01234","https://example.com"," +91 1234567890123456789"]){
   assert.throws(()=>buildQuoteLink(value,input),/WhatsApp number/);
 }
});
test("rejects blank names or descriptions",()=>{
 assert.throws(()=>buildQuoteLink("911234567890",{...input,name:"  "}),/Enter your name/);
 assert.throws(()=>buildQuoteLink("911234567890",{...input,details:"  "}),/Enter your name/);
});

