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

// await rc.restapi().account().extension().presence().put({
// 	userStatus: "Available",
// });

const r = await rc.restapi().account().extension().presence().get();

console.log(JSON.stringify(r, null, 2));

await rc.revoke();
