import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { toast } from "sonner";
import axios from "axios";
import { BACKEND_URL } from "@/lib/config";

export function Form() {
  const [github, setgithub] = useState("");
  // const [linkedin, setlinkedin] = useState("");

  async function onSubmit() {
    if (!github) {
      toast("please provide valid github and linkedin url ");
      return;
    }
    await axios.post(`${BACKEND_URL}/api/v1/pre-interview`, {
      github,
    });
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-6 px-4">
      <h2 className="text-center text-2xl font-semibold">
        Ai interview Kickstart
      </h2>
      <div className="flex w-full max-w-sm flex-col gap-4 ">
        {/*<Input
          placeholder="Linkedin URL"
          value={linkedin}
          onChange={(e) => setlinkedin(e.target.value)}
        />*/}
        <Input
          placeholder="Github URL"
          value={github}
          onChange={(e) => setgithub(e.target.value)}
        />
        <div className="flex justify-center pt-2">
          <Button onClick={onSubmit}>Start Interview</Button>
        </div>
      </div>
    </div>
  );
}

export default Form;
