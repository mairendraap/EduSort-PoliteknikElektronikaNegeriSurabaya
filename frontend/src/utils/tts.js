// Text-to-Speech Helper wrapping window.speechSynthesis
// Designed for accessibility, reads prompts in Indonesian (id-ID)

class SpeechAssist {
  constructor() {
    this.synth = window.speechSynthesis;
    this.enabled = true;
    this.voice = null;
    this.rate = 1.0; // Speed of speech
    this.volume = 1.0;
    
    // Attempt to load Indonesian voice
    if (this.synth) {
      this.loadVoice();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.loadVoice();
      }
    }
  }

  loadVoice() {
    try {
      const voices = this.synth.getVoices();
      // Search for Indonesian locale 'id-ID' or similar
      const idVoice = voices.find(v => v.lang.startsWith('id') || v.lang.includes('ID'));
      if (idVoice) {
        this.voice = idVoice;
      }
    } catch (e) {
      console.warn("Could not load voices: ", e);
    }
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (!enabled) {
      this.cancel();
    }
  }

  setRate(rate) {
    this.rate = rate;
  }

  speak(text) {
    if (!this.synth || !this.enabled) return;
    
    // Cancel ongoing speech to prevent queues backing up
    this.synth.cancel();
    
    try {
      const utterance = new SpeechSynthesisUtterance(text);
      if (this.voice) {
        utterance.voice = this.voice;
      }
      utterance.lang = 'id-ID';
      utterance.rate = this.rate;
      utterance.volume = this.volume;
      
      this.synth.speak(utterance);
    } catch (e) {
      console.warn("Speech Synthesis error: ", e);
    }
  }

  cancel() {
    if (this.synth) {
      this.synth.cancel();
    }
  }
}

export const ttsAssist = new SpeechAssist();
