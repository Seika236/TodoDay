export function generateDiscordAuthUrl(stateParam: string) {
  const query_params = {
    client_id: process.env.OAUTH_DISCORD_CLIENT_ID,
    client_secret: process.env.OAUTH_DISCORD_SECRET_KEY,
    redirect_uri: process.env.OAUTH_DISCORD_REDIRECT_URL,
    response_type: "code",
    prompt: "consent",
    state: stateParam,
    integration_type: 0,
    scope: ["openid"],
  };

  let queryParamsUrl = "";

  for (let key in query_params) {
    if (Array.isArray(query_params[key])) {
      queryParamsUrl += key + "=" + query_params[key].join(" ");
    } else {
      queryParamsUrl += key + "=" + query_params[key] + "&";
    }
  }

  const discordUrl = "https://discord.com/oauth2/authorize";

  return `${discordUrl}?${queryParamsUrl}`;
}
