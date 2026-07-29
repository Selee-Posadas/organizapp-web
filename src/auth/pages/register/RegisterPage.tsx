import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { Mail, Lock, LogIn, UserPlus, User } from "lucide-react";
import { toast } from "sonner";

import { useAuthStore } from "@/auth/store/auth.store";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BrutalInput } from "@/components/custom/BrutalInput";

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuthStore();
  const [isPosting, setIsPosting] = useState(false);

  const handleRegister = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!name || !email || !password) {
      toast.error("Por favor, completa todos los campos del formulario.");
      return;
    }

    setIsPosting(true);

    try {
      const success = await register(email, password, name);

      if (success) {
        toast.success("¡Cuenta creada! Bienvenido al planner.");
        navigate("/");
      } else {
        toast.error("No se pudo crear la cuenta. Revisa los datos.");
      }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      toast.error("Error de conexión con el servidor central.");
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-[8px_4px_0px_0px_rgba(0,0,0,1)] px-4 sm:px-6 lg:px-8 pt-15" >
        <CardHeader className="text-center flex flex-col items-center gap-2">
          <UserPlus
            size={40}
            className="mx-auto text-brutal-text bg-accent-secondary p-2 rounded-full border-3 border-brutal-border"
          />
          <CardTitle className="mt-1 text-3xl font-technical">Únete al Planner</CardTitle>
          <CardDescription className="font-light text-accent-danger text-sm uppercase tracking-wider">
            Life is better when you plan it!
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleRegister} className="space-y-2">
            <BrutalInput
              label="Nombre Completo"
              name="name"
              placeholder="John Doe"
              type="text"
              icon={User}
              required
            />

            <BrutalInput
              label="Email"
              name="email"
              placeholder="tunombre@email.com"
              type="email"
              icon={Mail}
              required
            />

            <BrutalInput
              label="Contraseña"
              name="password"
              placeholder="Mínimo 8 caracteres"
              type="password"
              icon={Lock}
              minLength={8}
              required
            />

            <Button
              type="submit"
              size="lg"
              variant="default"
              className="w-full mt-6"
              isLoading={isPosting}
            >
              Crear Cuenta →
            </Button>
          </form>

          <div className="mt-8 text-center border-t-3 border-brutal-border pt-6">
            <p className="font-body text-brutal-text/80">
              ¿Ya tienes una cuenta?
            </p>
            <Link
              to="/auth/login"
              className="font-heading uppercase text-lg hover:underline inline-flex items-center gap-2 mt-2"
            >
              <LogIn size={20} />
              Inicia Sesión
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};