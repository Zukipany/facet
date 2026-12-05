// Source code is private. This file shows only its types and signatures.

import Cocoa
import WebKit
final class AppDelegate: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKUIDelegate { /* private */ }
    func appendLog(_ s: String) { /* private */ }
    func applicationDidFinishLaunching(_ notification: Notification) { /* private */ }
    func statusPage(_ text: String, error: Bool = false) -> String { /* private */ }
    func pythonPath() -> String { /* private */ }
    func startEngine() { /* private */ }
    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { /* private */ }
    func applicationWillTerminate(_ notification: Notification) { /* private */ }
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { /* private */ }
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) { /* private */ }
    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? { /* private */ }
    func webView(_ webView: WKWebView, runOpenPanelWith parameters: WKOpenPanelParameters, initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping ([URL]?) -> Void) { /* private */ }
    @objc func reloadPage(_ sender: Any?) { /* private */ }
    func buildMenu() { /* private */ }
