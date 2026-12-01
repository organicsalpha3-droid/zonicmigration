import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

// On Windows OneDrive environments, concurrent mkdir calls on existing directories
// can intermittently throw EPERM instead of EEXIST. Safely handle this.
const origMkdir = fs.mkdir;
fs.mkdir = function(p, options, cb) {
  if (typeof options === "function") {
    cb = options;
    options = {};
  }
  return origMkdir.call(fs, p, options, (err, ...args) => {
    if (err && (err.code === "EPERM" || err.code === "EEXIST")) {
      try {
        if (fs.existsSync(p) && fs.statSync(p).isDirectory()) {
          return cb ? cb(null) : undefined;
        }
      } catch {}
    }
    return cb ? cb(err, ...args) : undefined;
  });
};

const origPromisesMkdir = fs.promises.mkdir;
fs.promises.mkdir = async function(p, options) {
  try {
    return await origPromisesMkdir.call(fs.promises, p, options);
  } catch (err) {
    if (err && (err.code === "EPERM" || err.code === "EEXIST")) {
      try {
        if (fs.existsSync(p) && fs.statSync(p).isDirectory()) {
          return p;
        }
      } catch {}
    }
    throw err;
  }
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@": path.resolve(__dirname, "src"),
    };
    config.cache = false;
    return config;
  },
};

export default nextConfig;
