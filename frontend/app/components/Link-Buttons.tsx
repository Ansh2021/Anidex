import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function ListPage() {
  return (
    <Link href="/List">
      <Button>
        Explore! <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </Link>
  );
}

export function NewsPage() {
  return (
    <Link href="/News">
      <Button>
        Learn! <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </Link>
  );
}

export function IdentifierPage() {
  return (
    <Link href="/Identifier">
      <Button>
        Discover! <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </Link>
  );
}

export function SocialsPage() {
  return (
    <Link href="/Socials">
      <Button>
        Connect! <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </Link>
  );
}
