const test=require("node:test");
const assert=require("node:assert/strict");
const {app,pool}=require("./app");
test("health endpoint exists",async()=>{
  const server=app.listen(0); const port=server.address().port;
  const response=await fetch(`http://127.0.0.1:${port}/health`);
  const body=await response.json();
  assert.equal(response.status,200); assert.equal(body.status,"ok");
  server.close(); await pool.end();
});
