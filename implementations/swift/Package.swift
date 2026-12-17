// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "kenya-kra-personal-identification-number-with-swift",
    platforms: [.macOS(.v10_15), .iOS(.v13), .tvOS(.v13), .watchOS(.v6)],
    products: [
        .library(name: "PublicProjectsKenyaKraPersonalIdentificationNumber", targets: ["PublicProjectsKenyaKraPersonalIdentificationNumber"]),
    ],
    targets: [
        .target(name: "PublicProjectsKenyaKraPersonalIdentificationNumber"),
        .testTarget(name: "PublicProjectsKenyaKraPersonalIdentificationNumberTests", dependencies: ["PublicProjectsKenyaKraPersonalIdentificationNumber"]),
    ]
)
