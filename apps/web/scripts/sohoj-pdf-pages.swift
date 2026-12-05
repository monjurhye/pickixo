// Helper for sohoj-print-pdf.mjs (macOS: PDFKit). Usage:
//   swift sohoj-pdf-pages.swift <file.pdf> <outDir>
// Prints "pages=<n> worksheet=<p> answers=<p>" and writes cover.png (page 1)
// and sample-1..3.png (first chapter page, first worksheet page, first answer page).
import PDFKit
import AppKit
let a = CommandLine.arguments
guard let doc = PDFDocument(url: URL(fileURLWithPath: a[1])) else { fatalError("cannot open \(a[1])") }
var ch = 0, ws = 0, key = 0
for i in 0..<doc.pageCount {
  let t = doc.page(at: i)?.string ?? ""
  if ch == 0 && t.contains("📖") { ch = i + 1 }
  if ws == 0 && t.contains("✏") { ws = i + 1 }
  if key == 0 && t.contains("✅") { key = i + 1 }
}
print("pages=\(doc.pageCount) chapter=\(ch) worksheet=\(ws) answers=\(key)")
func png(_ n: Int, _ name: String, _ w: CGFloat) {
  guard n > 0, let p = doc.page(at: n - 1) else { return }
  let img = p.thumbnail(of: NSSize(width: w, height: w * 1.4142), for: .mediaBox)
  let rep = NSBitmapImageRep(data: img.tiffRepresentation!)!
  try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: "\(a[2])/\(name).png"))
}
png(1, "cover", 320)
png(ch, "sample-1", 909)
png(ws, "sample-2", 909)
png(key, "sample-3", 909)
