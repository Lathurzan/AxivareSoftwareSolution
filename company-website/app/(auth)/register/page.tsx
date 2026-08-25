import { constructMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export const metadata = constructMetadata({
  title: 'Register Portal Account',
  description: 'Create an enterprise client account with Axivare.',
});

export default function RegisterPage() {
  return (
    <div className="py-32 bg-white dark:bg-slate-950 min-h-[80vh] flex items-center justify-center transition-colors duration-200">
      <Container className="max-w-md">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Create Enterprise Account</CardTitle>
            <CardDescription>Register your business email for access</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <Input label="First Name" placeholder="Jane" />
              <Input label="Last Name" placeholder="Smith" />
            </div>
            <Input label="Work Email" type="email" placeholder="jane@company.com" />
            <Input label="Password" type="password" placeholder="••••••••" />
            <Button variant="primary" className="w-full">
              Create Account
            </Button>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}
