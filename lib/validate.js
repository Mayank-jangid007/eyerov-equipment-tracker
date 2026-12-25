// Shared validation, also unit-tested directly.
const STATUSES = ["Available","In Use","Maintenance","Retired"];
function validateEquipment(input={}) {
  const name=String(input.name||"").trim(), type=String(input.type||"").trim(), status=String(input.status||"Available").trim();
  if(!name) return {error:"Name is required"};
  if(!type) return {error:"Type is required"};
  if(!STATUSES.includes(status)) return {error:"Invalid status"};
  return {value:{name,type,status}};
}
module.exports={STATUSES,validateEquipment};
