"use client";

import {
    AlertTriangle,
    Loader2,
} from "lucide-react";

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface DeleteBannerDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    bannerTitle?: string;
    isDeleting: boolean;
    onConfirm: () => void;
}

export function DeleteBannerDialog({
    open,
    onOpenChange,
    bannerTitle,
    isDeleting,
    onConfirm,
}: DeleteBannerDialogProps) {
    return (
        <AlertDialog
            open={open}
            onOpenChange={(value) => {
                if (!isDeleting) onOpenChange(value);
            }}
        >
            <AlertDialogContent>
                <AlertDialogHeader>
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-red-50">
                        <AlertTriangle className="h-5 w-5 text-red-600" />
                    </div>

                    <AlertDialogTitle>
                        Delete banner?
                    </AlertDialogTitle>

                    <AlertDialogDescription>
                        Are you sure you want to delete{" "}
                        <span className="font-medium text-foreground">
                            {bannerTitle || "this banner"}
                        </span>
                        ? This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel disabled={isDeleting}>
                        Cancel
                    </AlertDialogCancel>

                    <AlertDialogAction
                        onClick={(e) => {
                            e.preventDefault();
                            onConfirm();
                        }}
                        disabled={isDeleting}
                        className="bg-red-600 hover:bg-red-700"
                    >
                        {isDeleting && (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        )}
                        Delete banner
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}