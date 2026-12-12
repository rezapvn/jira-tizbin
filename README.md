# Tizbin ⚡️

Tizbin helps the team focus on its Jira board: delayed reviews, QA and Pend, story deadlines, freeze confirmations, and work in progress.

## Install

Download [tizbin.zip](https://github.com/rezapvn/jira-tizbin/raw/refs/heads/main/tizbin.zip), unzip it into a permanent folder, open chrome://extensions, enable Developer mode, choose Load unpacked, and select the extracted folder containing manifest.json. Open the PRO Jira board.

## Updates

Tizbin checks for signed application updates every 30 minutes. Click Update in the extension popup or on-board notice to approve a release, then reload Jira when ready. Later keeps your current version. You can also use Check for updates in the toolbar popup. No GitHub account is needed.

Chrome shell or permission changes require downloading a new package and reloading the unpacked extension. For an existing installation, replace the files in the same unpacked folder with the latest ZIP contents, click Reload for Tizbin in chrome://extensions, then refresh Jira. Keeping the same folder avoids creating a second extension installation. If Jira blocks a downloaded application, Tizbin uses its packaged copy and asks you to install the latest package.

This repository contains installation files and signed release artifacts only. No Jira issue data or private signing keys are stored here.
