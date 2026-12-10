"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { CustomerForm } from "@/components/CustomerForm";

export function AddCustomerButton() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  return (
    <>
      <Button onClick={() => setOpen(true)}><Plus /> Add customer</Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-md">
          <SheetHeader><SheetTitle>New customer</SheetTitle></SheetHeader>
          <div className="px-4 pb-6">
            <CustomerForm onSaved={(c) => { setOpen(false); router.push(`/customers/${c.id}`); }} />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
