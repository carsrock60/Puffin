// The download engines report machine-readable stage names. This module is the
// single place that decides what each one means to a person, so the download
// panel and its tests never drift apart. Both engines share every label; only
// the device name changes, and the payload marks which engine it came from.
export function describeDownloadStage(job) {
  const pi = job?.device === "pi";
  const device = pi ? "the Pi" : "this device";
  const status = job?.status;
  const stage = String(job?.stage || "").toLowerCase();
  const progress = Number(job?.progress) || 0;

  if (status === "failed") {
    return { label: "Download failed", detail: job?.error || `The ${pi ? "Pi" : "on-device downloader"} could not finish this download.` };
  }
  if (status === "cancelled") {
    return { label: "Download cancelled", detail: `The ${pi ? "Pi" : "on-device downloader"} stopped the download and cleaned up its temporary files.` };
  }
  if (status === "ready") {
    return {
      label: "Download complete",
      detail: pi ? "Receiving the finished file from the Pi…" : "Copying the finished file into your Puffin library…",
    };
  }
  if (status === "queued" && !stage) {
    return {
      label: pi ? "Queued on the Pi" : "Queued",
      detail: pi ? "Waiting for the Pi to start this download…" : "Waiting for the on-device downloader to start this download…",
    };
  }
  if (status === "starting" || status === "preparing") {
    return {
      label: "Preparing download",
      detail: pi ? "Checking the Pi and making room for the new file…" : "Starting the on-device downloader and making room for the new file…",
    };
  }
  if (status === "converting" || stage === "processing") {
    return {
      label: "Processing media",
      detail: "Combining video and audio, finishing the container, and fetching subtitles…",
    };
  }
  if (progress > 0) {
    const details = [job?.speed, job?.eta ? `${job.eta} remaining` : ""].filter(Boolean);
    return {
      label: `Downloading on ${device} · ${Math.round(Math.min(100, progress))}%`,
      detail: details.length ? details.join(" · ") : "Calculating transfer speed and remaining time…",
    };
  }
  const named = {
    preparing: { label: "Preparing download", detail: pi ? "Checking the Pi and making room for the new file…" : "Starting the on-device downloader and making room for the new file…" },
    resolving: { label: "Resolving media", detail: "Asking YouTube for the video, audio, and subtitle formats…" },
    downloading: { label: `Downloading on ${device}`, detail: "Receiving data directly from YouTube…" },
    processing: { label: "Processing media", detail: "Combining video and audio, finishing the container, and fetching subtitles…" },
    completed: { label: "Download complete", detail: `The ${pi ? "Pi" : "on-device downloader"} finished the file.` },
  };
  if (named[stage]) return named[stage];
  // Engines from before named stages send free text such as "Contacting
  // YouTube"; keep showing it rather than inventing a stage.
  if (job?.stage) return { label: `Downloading on ${device}`, detail: `${job.stage}…` };
  return {
    label: `Downloading on ${device}`,
    detail: pi ? "Waiting for the Pi to report progress…" : "Waiting for the on-device downloader to report progress…",
  };
}
