import ElevenLabs from "elevenlabs-node";
import dotenv from "dotenv";
dotenv.config();

const elevenLabsApiKey = process.env.ELEVEN_LABS_API_KEY;
const voiceID = process.env.ELEVEN_LABS_VOICE_ID;
const modelID = process.env.ELEVEN_LABS_MODEL_ID;

const voice = new ElevenLabs({
  apiKey: elevenLabsApiKey,
  voiceId: voiceID,
});

async function convertTextToSpeech({ text, fileName }) {
  console.log(`userMessage  ${voiceID}`);
  await voice.textToSpeech({
    fileName: fileName,
    textInput: text,
    voiceId: 'lUfD1MuJSO6UkL3CQ2Ae',
    stability: 0.6,
    similarityBoost: 0.9,
    modelId: 'eleven_monolingual_v1',
    style: 1,
    speakerBoost: true,
  });
}

export { convertTextToSpeech, voice };
