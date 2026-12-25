import { Link } from "react-router-dom";
import { LOGO_URL } from "@/lib/logo";

export function Brand() {
  return <Link to="/" className="flex items-center gap-2 text-base"><img src={LOGO_URL} alt="" className="h-11 w-11" /><span><b>saavn</b>API</span></Link>;
}
