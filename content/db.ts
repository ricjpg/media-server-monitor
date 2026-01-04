import type { AppCardProps, NavProps } from "../interfaces/interface";
import { loadEnvFile } from "node:process";
// import jellyfin from "../public/img/jellyfin.png";

loadEnvFile();

export const appItems: AppCardProps[] = [
  {
    name: "Jellyfin",
    description:
      "Jellyfin is the volunteer-built media solution that puts you in control of your media. Stream to any device from your own server, with no strings attached. Your media, your server, your way.",
    href: `${process.env.domain}${process.env.jellyfin_port}`,
    imgSrc: "jellyfin.png",
  },
  {
    name: "Jellyseerr",
    description:
      "Jellyseerr is an Open-source media request and discovery manager for Jellyfin, Plex, and Emby.",
    href: `${process.env.domain}${process.env.jellyseerr_port}`,
    imgSrc: "jellyseerr.webp",
  },
  {
    name: "Prowlarr",
    description:
      "Prowlarr is an indexer manager/proxy built on the popular *arr .net/reactjs base stack to integrate with your various PVR apps, supporting management of both Torrent Trackers and Usenet Indexers.",
    href: `${process.env.domain}${process.env.prowlarr_port}`,
    imgSrc: "prowlarr.png",
  },
  {
    name: "qBittorrent",
    description:
      "The qBittorrent project aims to provide an open-source software alternative to µTorrent.",
    href: `${process.env.domain}${process.env.qbittorrent_port}`,
    imgSrc: "qbittorrent.png",
  },
  {
    name: "Radarr",
    description: "Movie organizer/manager for usenet and torrent users.",
    href: `${process.env.domain}${process.env.radarr_port}`,
    imgSrc: "radarr.png",
  },
  {
    name: "Sonarr",
    description:
      "Sonarr is an internet PVR for Usenet and Torrents, with features like manual search and automatic failed download handling.",
    href: `${process.env.domain}${process.env.sonarr_port}`,
    imgSrc: "sonarr.webp",
  },
  {
    name: "Bazarr",
    description:
      "Bazarr is a companion application to Sonarr and Radarr that manages and downloads subtitles based on your requirements.",
    href: `${process.env.domain}${process.env.bazarr_port}`,
    imgSrc: "bazarr.png",
  },
];

export const navItems: NavProps[] = [
  {
    title: "Media-server",
    description: "Manage your self-hosted media server",
    href: "/media-server",
    position: "center",
  },
  {
    title: "Databases",
    description: "Manage your self-hosted databases",
    href: "/db",
    position: "left",
  },
  {
    title: "Apps",
    description: "Manage your self-hosted apps",
    href: "/apps",
    position: "right",
  },
  {
    title: "Telemetry",
    description: "Watch your self-hosted apps usage",
    href: "/telemetry",
    position: "right",
  },
];
