"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { LuArrowDownLeft, LuArrowUpRight, LuBellRing, LuCheck, LuGift, LuHeadphones, LuServer, LuTerminal } from "react-icons/lu";
import { DiscordMark } from "@/components/discord-mark";
import styles from "./cards.module.css";

const portraits = {
  noa: "/assets/avatar-noa.jpg",
  kai: "/assets/avatar-kai.jpg",
  rio: "/assets/avatar-rio.jpg",
};

function Portrait({ person, className = "" }: { person: keyof typeof portraits; className?: string }) {
  return <Image className={className} src={portraits[person]} alt="" width={160} height={160} draggable={false} unoptimized />;
}

const messages = [
  { person: "noa", name: "noa", text: "you have to see this", channel: "#general", outgoing: false },
  { person: "kai", name: "you", text: "already on it.", channel: "#general", outgoing: true },
  { person: "rio", name: "rio", text: "see you in voice?", channel: "Direct message", outgoing: false },
  { person: "noa", name: "noa", text: "just dropped something new", channel: "#creative", outgoing: false },
  { person: "kai", name: "you", text: "this looks so good", channel: "#creative", outgoing: true },
] as const;

function ActivityArtwork() {
  const [step, setStep] = useState(0);
  const [advancing, setAdvancing] = useState(false);

  useEffect(() => {
    let finish: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setAdvancing(true);
      finish = setTimeout(() => {
        setStep((current) => (current + 1) % messages.length);
        setAdvancing(false);
      }, 560);
    }, 3200);
    return () => { clearInterval(interval); if (finish) clearTimeout(finish); };
  }, []);

  return (
    <div className={styles.activityWindow}>
      <div className={styles.activityHeader}><DiscordMark size={16} /><span>Your activity</span><small><i /> LIVE</small></div>
      <div className={styles.feedViewport}>
        <div className={styles.feedTrack} data-advancing={advancing}>
          {Array.from({ length: 4 }, (_, index) => {
            const message = messages[(step + index) % messages.length];
            return <div className={styles.message} key={`${step}-${index}`}>
              <Portrait person={message.person} />
              <div><strong>{message.name} <small>{message.channel}</small></strong><span>{message.text}</span></div>
              {message.outgoing ? <LuArrowUpRight /> : <LuArrowDownLeft />}
            </div>;
          })}
        </div>
      </div>
      <div className={styles.activityFooter}><span><i /> Incoming</span><span><i /> Outgoing</span></div>
    </div>
  );
}

function ProfileArtwork() {
  const [bio, setBio] = useState(0);
  const bios = ["making this space mine.", "a little music, a little magic.", "somewhere in creative mode."];
  useEffect(() => {
    const interval = setInterval(() => setBio((current) => (current + 1) % 3), 4200);
    return () => clearInterval(interval);
  }, []);
  return <>
    <div className={styles.profileWindow}>
      <div className={styles.profileCover}><Portrait person="noa" /><span>in my own world.</span></div>
      <div className={styles.profileIdentity}><Portrait person="noa" /><span><strong>noa</strong><small>@noa.wav</small></span><DiscordMark size={16} /></div>
      <div className={styles.profileBio}><small>ABOUT ME</small><span key={bio}>{bios[bio]}</span></div>
      <div className={styles.profileMusic}><LuHeadphones /><span><strong>Late night playlist</strong><small>Listening to music</small></span><i /><i /><i /><i /></div>
    </div>
    <span className={styles.pencil}><i /></span>
  </>;
}

function PresenceArtwork() {
  const [step, setStep] = useState(0);
  const events = ["is online", "is listening to music", "updated their profile"];
  useEffect(() => {
    const interval = setInterval(() => setStep((current) => (current + 1) % 3), 3800);
    return () => clearInterval(interval);
  }, []);
  return <>
    <div className={styles.presencePortrait}><Portrait person="rio" /><i /></div>
    <div className={styles.presenceBubble} key={step}><span>rio</span><strong>{events[step]}</strong><small>just now</small></div>
    <div className={styles.presenceNotice}><LuBellRing /><span><strong>You&apos;re in the loop.</strong><small>Profile, presence & activity updates.</small></span></div>
    <div className={styles.presencePeople}><Portrait person="noa" /><Portrait person="kai" /><span>Keep your people close.</span></div>
  </>;
}

export function FeatureArtwork({ visual }: { visual: string }) {
  let artwork;
  switch (visual) {
    case "activity": artwork = <ActivityArtwork />; break;
    case "nitro": artwork = <>
      <span className={styles.nitroGift}><LuGift strokeWidth={1.5} /></span>
      <span className={styles.nitroBoost}>
        <svg viewBox="0 0 8 12" aria-hidden="true">
          <path d="M4 0 0 4v4l4 4 4-4V4L4 0Zm3 7.59-3 3-3-3V4.41l3-3 3 3v3.18Z" fill="var(--mirage-accent)" />
          <path d="M2 4.83v2.34l2 2 2-2V4.83l-2-2-2 2Z" fill="var(--mirage-paper)" />
        </svg>
      </span>
      <div className={styles.nitroTicket}><LuGift /><span><strong>A gift just dropped.</strong><small>Mirage is on it.</small></span><LuCheck /></div>
    </>; break;
    case "modules": artwork = <>
      <div className={styles.keywordNotice}><Portrait person="noa" /><span><small>KEYWORD MATCH</small><strong>&quot;anyone up for a <mark>giveaway</mark>?&quot;</strong></span></div>
      <div className={styles.giveawayTicket}><LuGift /><span><small>GIVEAWAY JOINER</small><strong>You&apos;re on the list.</strong></span><LuCheck /></div>
      <div className={styles.moduleBell}><LuBellRing /></div><span className={styles.moduleCaption}>Only the pings that matter.</span>
    </>; break;
    case "profile": artwork = <ProfileArtwork />; break;
    case "stalker": artwork = <PresenceArtwork />; break;
    case "commands": artwork = <>
      <span className={`${styles.command} ${styles.commandUser}`}><Portrait person="noa" />/userinfo</span>
      <span className={`${styles.command} ${styles.commandHelp}`}><LuTerminal />/help</span>
      <span className={`${styles.command} ${styles.commandServer}`}><LuServer />/serverinfo</span>
      <span className={`${styles.command} ${styles.commandAvatar}`}><Portrait person="kai" />/useravatar</span>
      <span className={`${styles.command} ${styles.commandBanner}`}><DiscordMark size={16} />/userbanner</span>
      <span className={`${styles.command} ${styles.commandRpc}`}><LuHeadphones />/userrpc</span>
    </>; break;
    default: artwork = <div className={styles.settingsArtwork}>
      <div className={styles.setting}><span>Notifications</span><i className={styles.switchOn}><LuCheck /></i></div>
      <div className={styles.setting}><span>Quiet mode</span><i className={styles.switchOff}><span /></i></div>
      <div className={styles.tuning}><span>Make it yours.</span><div><i /><b /></div><div><i /><b /></div></div>
    </div>;
  }
  return <div className={`${styles.art} ${styles[`${visual}Art`] || ""}`} aria-hidden="true">{artwork}</div>;
}
