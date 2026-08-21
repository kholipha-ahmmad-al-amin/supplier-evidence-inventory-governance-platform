import express from'express';const a=express();a.get('/health',(_,r)=>r.json({status:'ok'}));a.listen(process.env.PORT||36400,'0.0.0.0');
