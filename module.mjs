// @ts-check
import { module } from "@prisma/composer";
import voiceCloneAppService from "./service.mjs";

export default module("voice-clone-app", ({ provision }) => {
  provision(voiceCloneAppService, { id: "voicecloneapp" });
});
