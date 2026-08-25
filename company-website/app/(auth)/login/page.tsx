import { constructMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export const metadata = constructMetadata({
  title: 'Client Portal Login',
  description: 'Access the Axivare enterprise portal.',
});

export default function LoginPage() {
  return (
    <div className="py-32 bg-white dark:bg-slate-950 min-h-[80vh] flex items-center justify-center transition-colors duration-200">
      <Container className="max-w-md">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Enterprise Portal Login</CardTitle>
            <CardDescription>Enter your credentials to access your account</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label="Email Address" type="email" placeholder="name@company.com" />
            <Input label="Password" type="password" placeholder="••••••••" />
            <Button variant="primary" className="w-full">
              Sign In
            </Button>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}
