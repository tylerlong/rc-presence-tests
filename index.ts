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

console.log(rc.token?.access_token);

await rc.revoke();
