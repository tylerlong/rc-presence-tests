import RingCentral from "@rc-ex/core";

const jwt = process.env.RINGCENTRAL_JWT_TOKEN;
if (!jwt) {
	throw new Error("RINGCENTRAL_JWT_TOKEN is required");
}

const rc = new RingCentral({
	server: process.env.RINGCENTRAL_SERVER_URL,
	clientId: process.env.RINGCENTRAL_CLIENT_ID,
	clientSecret: process.env.RINGCENTRAL_CLIENT_SECRET,
});

await rc.authorize({ jwt });

const r0 = await rc.restapi().account().extension().list();
const extensionIds = r0.records
	?.filter((l) => l.type === "User" && l.status === "Enabled")
	.slice(0, 50)
	.map((l) => l.id);

const r = await rc.post("/presence/v2/accounts/~/status/simple/bulk-fetch", {
	extensionIds,
});

console.log(JSON.stringify(r.data, null, 2));

await rc.revoke();
