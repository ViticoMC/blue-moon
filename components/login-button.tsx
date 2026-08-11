"use client";

import type React from "react";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { User, SignIn, AppWindow } from "@phosphor-icons/react";
import { checkSession } from "@/lib/check-session";

export function LoginButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    const res =  checkSession().then((res) => {
      setIsAdmin(res);
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        setIsOpen(false);
        router.push("/admin/dashboard");
      } else {
        const data = await response.json();
        setError(data.error || "Error al iniciar sesión");
      }
    } catch (error) {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="fixed bottom-4 right-4 z-40 bg-zinc-900/80 backdrop-blur-xl border-white/10 text-zinc-400 hover:text-white hover:bg-zinc-800/80 rounded-full px-4"
          >
            <User className="w-3.5 h-3.5 mr-2" />
            Admin
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-md bg-zinc-950 border-white/10 text-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-white">
              <SignIn className="w-5 h-5 text-violet-400" />
              Acceso Administrativo
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="username" className="text-zinc-300">Usuario</Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="Ingresa tu usuario"
                className="bg-zinc-900 border-white/10 text-white placeholder:text-zinc-500"
              />
            </div>
            <div>
              <Label htmlFor="password" className="text-zinc-300">Contraseña</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Ingresa tu contraseña"
                className="bg-zinc-900 border-white/10 text-white placeholder:text-zinc-500"
              />
            </div>
            {error && (
              <Alert variant="destructive" className="bg-red-950/50 border-red-500/30 text-red-300">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button
              type="submit"
              className="w-full bg-violet-600 hover:bg-violet-500 text-white"
              disabled={loading}
            >
              {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
      {isAdmin && panelBottom()}
    </div>
  );
}

function panelBottom() {
  const router = useRouter();

  return (
    <Button
      variant="outline"
      size="sm"
      className="fixed bottom-4 right-20 z-40 bg-zinc-900/80 backdrop-blur-xl border-white/10 text-zinc-400 hover:text-white hover:bg-zinc-800/80 rounded-full px-4"
      onClick={() => {
        router.push("/admin/dashboard");
      }}
    >
      <AppWindow className="w-3.5 h-3.5 mr-2" />
      Panel Administrativo
    </Button>
  );
}
