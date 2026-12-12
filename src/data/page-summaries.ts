import type { Project } from "@/data/projects";

/** Where it stands, from facts already on the page. */
const STANDS: Record<string, string> = {
  "logic-pcb":
    "One servo channel moves at 50 Hz, and the 12 V and 6 V rails checked out on V2. A longer current log is the next test.",
  "leader-follower-robotic-arm":
    "The follower mirrors the leader on shop Wi-Fi and two hotspots. Motion on the bench still jitters.",
  "bionic-arm":
    "One sensor board is built, and firmware can read that channel. Eight channels and gesture control are the next stage.",
  "vend-a-shoe":
    "The assembled dispenser was delivered to the client.",
  "multimodal-3d-printer":
    "The toolhead is mounted and the encoder reads the shaft. The LCD still needs to show that angle.",
  "3d-imaging-uav":
    "The sensor captures 128 light readings in one scan. Running that readout on this board is the next step.",
  "ecg-signal-conditioning":
    "Breadboard gain was 60.65 dB, and a wireless capture read 79.964 BPM against an 80 BPM simulator. The fabricated PCB is the next board to power.",
};

export function projectSummary(project: Project) {
  return {
    what: project.oneLine,
    did: project.contribution || project.keyHighlights[0] || "",
    stands: STANDS[project.slug] ?? project.buildStage,
  };
}

export const EXPERIENCE_SUMMARIES: Record<string, { what: string; did: string; stands: string }> = {
  "serpent-robotics": {
    what: "Teleoperated rope-climbing robots for tree work.",
    did: "I modified the power and logic boards, and I work on the leader-follower pair and a bench motor session.",
    stands: "A servo path is up on the V2 boards, with 12 V and 6 V checked on a meter.",
  },
  "grasp-laboratory": {
    what: "A rotating printer nozzle, and a line sensor for a wider image.",
    did: "I am reassembling the nozzle axis so the screen can show shaft angle, and integrating a 128-pixel line sensor.",
    stands: "The encoder is in the sketch. The screen and a live scan on this board are the next checks.",
  },
  "penn-adapt": {
    what: "Sensing hardware for a prosthetic arm that should follow muscle activity.",
    did: "I design the EMG boards and the mounts. One sensor board is built.",
    stands: "Firmware can read that one channel. Eight channels are the next stage.",
  },
  "brainchild-engineering": {
    what: "Client hardware: a shoe dispenser and a tennis-ball launcher.",
    did: "I built the Vend-A-Shoe enclosure and power path, and a tennis-ball launcher with an ESP32, flywheels, and a stepper feed.",
    stands: "Vend-A-Shoe was delivered. The 24 V power mistake is written on that project page.",
  },
  "quantum-opus": {
    what: "Test benches for detectors that can register a single photon.",
    did: "I set the fiber attenuation and used it to tell a flooded detector from a bad one.",
    stands: "Attenuation in the fiber path changed the behavior on the scope.",
  },
  "stealth-startup": {
    what: "A live interview avatar, and how long it took to start.",
    did: "I traced startup through Next.js, WebRTC, Pipecat, and Tavus, then changed the order the connections came up.",
    stands: "Startup went from 30 seconds to 7 seconds.",
  },
  "penn-spark": {
    what: "Software with Penn SPARK. The piece I can point to is Penn Plates.",
    did: "I built the dining app with student accounts and a loop people can use.",
    stands: "The live app is at pennplates.org.",
  },
};
