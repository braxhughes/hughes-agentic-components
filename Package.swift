// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "BraxDesignSystem",
    platforms: [.iOS(.v16), .macOS(.v13)],
    products: [.library(name: "BraxTokens", targets: ["BraxTokens"])],
    targets: [.target(name: "BraxTokens", path: "swift")]
)
