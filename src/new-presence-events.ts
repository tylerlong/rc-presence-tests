import RingCentral from "@rc-ex/core";
import WebSocketExtension from "@rc-ex/ws";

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

const wsExt = new WebSocketExtension();
await rc.installExtension(wsExt);

await wsExt.subscribe(
	["/presence/v2/accounts/~/extensions/-/status/simple"],
	(event) => {
		console.log(JSON.stringify(event, null, 2));
	},
);
