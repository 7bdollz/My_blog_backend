const apiBaseUrl = process.env.API_BASE_URL || "http://localhost:8080/myblogapi/v1";
const username = process.env.ADMIN_USERNAME;
const password = process.env.ADMIN_PASSWORD;

if (!username || !password) {
  console.error("Set ADMIN_USERNAME and ADMIN_PASSWORD before running this smoke test.");
  process.exit(1);
}

const loginResponse = await fetch(`${apiBaseUrl}/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, password }) });
if (!loginResponse.ok) throw new Error(`Login failed: ${loginResponse.status} ${await loginResponse.text()}`);
const setCookie = loginResponse.headers.get("set-cookie");
if (!setCookie) throw new Error("Login succeeded but no authentication cookie was returned");
const cookie = setCookie.split(";")[0];
const meResponse = await fetch(`${apiBaseUrl}/auth/me`, { headers: { Cookie: cookie } });
if (!meResponse.ok) throw new Error(`/auth/me failed: ${meResponse.status} ${await meResponse.text()}`);
const user = await meResponse.json();
if (user.role !== "ADMIN") throw new Error(`Expected ADMIN role, received ${user.role}`);
console.log(`Authenticated successfully as ${user.username} (${user.role})`);
