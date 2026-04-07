"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Terminal, Shield, Cpu, RefreshCw, Copy, Check } from "lucide-react";
import type { Persona } from "@chameleon/schemas";

export default function Dashboard() {
  const [persona, setPersona] = useState<Persona | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const fetchPersona = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate");
      const data = await res.json();
      setPersona(data);
      setCopied(false);
    } catch(err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (persona) {
      navigator.clipboard.writeText(JSON.stringify(persona, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 p-8 font-sans selection:bg-emerald-500/30">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 border-b border-neutral-800 pb-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium tracking-wide mb-2 uppercase">
              <Shield className="w-3.5 h-3.5" />
              Chameleon Engine Active
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-br from-white to-neutral-500 bg-clip-text text-transparent">
              Control Room
            </h1>
            <p className="text-neutral-400 max-w-lg">
              Generate scientifically plausible identities to poison browser fingerprinting requests out in the wild.
            </p>
          </div>
          
          <Button 
            onClick={fetchPersona} 
            disabled={loading}
            className="bg-white text-black hover:bg-neutral-200 font-semibold px-6 py-6 md:py-4 h-auto shadow-lg shadow-white/5 transition-all"
          >
            {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Terminal className="w-4 h-4 mr-2" />}
            Generate New Identity
          </Button>
        </div>

        {/* content */}
        {!persona ? (
           <div className="h-64 flex flex-col items-center justify-center border-2 border-dashed border-neutral-800 rounded-3xl text-neutral-500 space-y-4">
             <Cpu className="w-10 h-10 opacity-50" />
             <p className="font-medium tracking-wide">No identity loaded. Generate one to begin.</p>
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* User Agent Card */}
            <Card className="md:col-span-3 bg-neutral-900 border-neutral-800 shadow-2xl">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-white flex items-center justify-between">
                  Primary Signature
                  <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10">Active Simulation</Badge>
                </CardTitle>
                <CardDescription className="text-neutral-400">
                  The raw User-Agent string reported by the browser. 
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="p-4 bg-black rounded-lg border border-neutral-800 font-mono text-sm break-all text-emerald-300">
                  {persona.userAgent}
                </div>
              </CardContent>
            </Card>

            {/* Platform & OS */}
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-emerald-50 text-lg">Architecture</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">Platform</div>
                  <div className="text-lg font-medium text-white">{persona.platform}</div>
                </div>
              </CardContent>
            </Card>

            {/* Display Stats */}
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-emerald-50 text-lg">Display Metric</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">Resolution</div>
                  <div className="text-lg font-medium text-white">
                    {persona.screenWidth} <span className="text-neutral-500">×</span> {persona.screenHeight}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hardware Stats */}
            <Card className="bg-neutral-900 border-neutral-800">
              <CardHeader>
                <CardTitle className="text-emerald-50 text-lg">Hardware Spoof</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="flex justify-between items-center pb-3 border-b border-neutral-800">
                  <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Concurrency</div>
                  <div className="text-lg font-medium text-white">{persona.hardwareConcurrency} Cores</div>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-neutral-800">
                  <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Memory Allocation</div>
                  <div className="text-lg font-medium text-white">{persona.deviceMemory} GB</div>
                </div>
                <div className="flex justify-between items-center pt-1">
                  <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Canvas Poisoning</div>
                  <Badge variant="outline" className={persona.enableCanvasNoise ? "border-emerald-500/30 text-emerald-400" : "border-rose-500/30 text-rose-400"}>
                    {persona.enableCanvasNoise ? "Enabled" : "Disabled"}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Footer Action */}
            <div className="md:col-span-3 flex justify-end mt-4">
              <Button 
                variant="outline" 
                onClick={copyToClipboard}
                className="bg-neutral-900 border-neutral-700 hover:bg-neutral-800 text-white"
              >
                {copied ? <Check className="w-4 h-4 mr-2 text-emerald-400" /> : <Copy className="w-4 h-4 mr-2" />}
                {copied ? "Copied to Clipboard" : "Copy Persona JSON"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
