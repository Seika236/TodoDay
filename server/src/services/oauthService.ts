import axios from "axios";

interface ExchangeCodeResponse {
  token_type: string;
  access_token: string;
  expires_in: number;
  refresh_token: string;
  scope: string;
  id_token: string;
}

interface UserData {
  id: string;
  username: string;
  avatar: string;
  global_name: string;
  locale: string;
  email: string;
  verified: boolean;
}

type ExchageCode = (code: string) => Promise<ExchangeCodeResponse | undefined>;
type GetUserData = (
  accessToken: string,
  tokenType: string,
) => Promise<UserData | undefined>;

class OAuthService {
  exchageCode: ExchageCode = async (code: string) => {
    try {
      const body = new URLSearchParams({
        client_id: process.env.OAUTH_DISCORD_CLIENT_ID || "",
        client_secret: process.env.OAUTH_DISCORD_SECRET_KEY || "",
        code: code,
        grant_type: "authorization_code",
        redirect_uri: process.env.OAUTH_DISCORD_REDIRECT_URL || "",
      });

      const response = await axios.post(
        "https://discord.com/api/oauth2/token",
        body,
        { headers: { "Content-Type": "application/x-www-form-urlencoded" } },
      );
      return response.data;
    } catch (e) {
      return null;
    }
  };

  getUserData: GetUserData = async (accessToken: string, tokenType: string) => {
    try {
      const response = await axios.get("https://discord.com/api/v9/users/@me", {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `${tokenType} ${accessToken}`,
        },
      });
      return response.data;
    } catch (e) {
      console.log(e);
      return null;
    }
  };
}

export default new OAuthService();
