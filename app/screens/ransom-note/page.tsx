"use client"

import { FullscreenPrank } from "@/components/fullscreen-prank"
import { DRILL_EXIT, useBlink, useCustomText } from "@/components/prank-kit"

// A ransom note opened in Notepad, the way many modern attacks leave one in every folder.
const NOTE = `Your network has been penetrated.

__CUSTOM__All files on each host in the network have been encrypted with a strong
algorithm. Backups were either encrypted or deleted, and backup disks
were formatted. Shadow copies were also removed, so F8 or any other
methods may damage the encrypted data but not recover it.

We exclusively have decryption software for your situation.
No decryption software is available in the public.

DO NOT RESET OR SHUTDOWN - files may be damaged.
DO NOT RENAME the encrypted files.
DO NOT MOVE the encrypted files.
DO NOT use public decryption software - it will damage your files.

To get information on the ransom and proof of decryption, contact us
using the chat link shown in your personal page. We will decrypt two
small files for free so you know we can do it.

Your personal ID:  4F2A-91C7-D03B-58E6
Your deadline:     72 hours from the first encryption

If you do not contact us, the price will double and the files you
have not paid for will be published.
`

export default function RansomNoteScreen() {
  const caret = useBlink(530)
  const custom = useCustomText()
  const note = NOTE.replace("__CUSTOM__", custom.text ? `${custom.text}\n\n` : "")
  return (
    <FullscreenPrank exitMessage={custom.drill ? DRILL_EXIT : "NO FILES WERE ENCRYPTED - IT WAS A PRANK!"} className="bg-[#0b6aa8]">
      <div className="flex h-full w-full items-center justify-center p-4">
        <div className="flex h-[88%] w-full max-w-3xl flex-col overflow-hidden rounded-md border border-gray-400 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#f3f3f3] px-3 py-1.5 text-xs text-gray-800">
            <span>README_RESTORE_FILES.txt - Notepad</span>
            <span className="flex gap-4 text-gray-500"><span>&mdash;</span><span>&#9633;</span><span>&times;</span></span>
          </div>
          <div className="flex gap-4 border-b border-gray-200 bg-white px-3 py-1 text-xs text-gray-700"><span>File</span><span>Edit</span><span>Format</span><span>View</span><span>Help</span></div>
          <pre className="flex-1 overflow-auto whitespace-pre-wrap p-3 font-mono text-[13px] leading-snug text-black">{note}{caret ? "|" : " "}</pre>
          <div className="border-t border-gray-200 bg-[#f3f3f3] px-3 py-1 text-[11px] text-gray-600">Ln 24, Col 1 &nbsp;&nbsp; 100% &nbsp;&nbsp; Windows (CRLF) &nbsp;&nbsp; UTF-8</div>
        </div>
      </div>
    </FullscreenPrank>
  )
}
