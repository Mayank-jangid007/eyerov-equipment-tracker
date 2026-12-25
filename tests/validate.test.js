const test=require("node:test"); const assert=require("node:assert");
const {validateEquipment}=require("../lib/validate.js");
test("valid equipment passes",()=>assert.deepEqual(validateEquipment({name:" ROV ",type:"Robot",status:"In Use"}).value,{name:"ROV",type:"Robot",status:"In Use"}));
test("missing name fails",()=>assert.ok(validateEquipment({type:"Robot"}).error));
test("bad status fails",()=>assert.ok(validateEquipment({name:"A",type:"B",status:"Lost"}).error));
