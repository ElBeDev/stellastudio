// Genera la máscara de primer plano (sujeto) de una foto con Vision.
// Uso: swift mascara.swift entrada.png salida-mascara.png
import Foundation
import Vision
import CoreImage

let a = CommandLine.arguments
guard a.count == 3, let ci = CIImage(contentsOf: URL(fileURLWithPath: a[1])) else { FileHandle.standardError.write("uso: mascara.swift entrada salida\n".data(using: .utf8)!); exit(1) }
let handler = VNImageRequestHandler(ciImage: ci)
let req = VNGenerateForegroundInstanceMaskRequest()
do {
  try handler.perform([req])
  guard let r = req.results?.first else { print("sin sujeto: \(a[1])"); exit(2) }
  let buf = try r.generateScaledMaskForImage(forInstances: r.allInstances, from: handler)
  let mask = CIImage(cvPixelBuffer: buf)
  try CIContext().writePNGRepresentation(of: mask, to: URL(fileURLWithPath: a[2]), format: .L8, colorSpace: CGColorSpace(name: CGColorSpace.linearGray)!)
  print("ok \(r.allInstances.count) instancia(s): \(a[2])")
} catch { print("error: \(error)"); exit(3) }
