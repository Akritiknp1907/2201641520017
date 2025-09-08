export type LogLevel = "info" | "debug" | "warn" | "error" | "fatal"
export type LogPackage =
  | "api"
  | "component"
  | "hook"
  | "page"
  | "state"
  | "style"
  | "auth"
  | "config"
  | "middleware"
  | "utils"

export async function logEvent(level: LogLevel, pkg: LogPackage, message: string): Promise<void> {
  const token = localStorage.getItem("authToken")
  const payload = { stack: "frontend", level, package: pkg, message }
  try {
    await fetch("http://20.244.56.144/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token ? `Bearer ${token}` : "",
      },
      body: JSON.stringify(payload),
    })
  } catch (e) {
    void e
  }
}
