
import React, { useState } from "react";
import { useLeave } from "@/contexts/LeaveContext";
import { Button } from "@/component/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/component/ui/card";
import { Label } from "@/component/ui/label";
import { Textarea } from "@/component/ui/textarea";
import { Calendar } from "@/component/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/component/ui/popover";
import { format, addDays, isAfter, isBefore, isEqual } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { DateRange } from "react-day-picker";

const LeaveRequestForm: React.FC = () => {
    const { applyForLeave } = useLeave();
    const [reason, setReason] = useState("");
    const [dateRange, setDateRange] = useState<DateRange | undefined>({
        from: addDays(new Date(), 1),
        to: addDays(new Date(), 5),
    });
    const [error, setError] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!dateRange?.from || !dateRange?.to) {
            setError("Please select a date range for your leave");
            return;
        }

        if (reason.trim() === "") {
            setError("Please provide a reason for your leave");
            return;
        }

        applyForLeave({
            startDate: dateRange.from,
            endDate: dateRange.to,
            reason: reason.trim(),
        });

        // Reset form
        setReason("");
        setDateRange({
            from: addDays(new Date(), 1),
            to: addDays(new Date(), 5),
        });
        setError("");
    };

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle>Apply for Leave</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="dateRange">Date Range</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    id="dateRange"
                                    variant={"outline"}
                                    className={cn(
                                        "w-full justify-start text-left font-normal",
                                        !dateRange && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {dateRange?.from ? (
                                        dateRange.to ? (
                                            <>
                                                {format(dateRange.from, "LLL dd, y")} -{" "}
                                                {format(dateRange.to, "LLL dd, y")}
                                            </>
                                        ) : (
                                            format(dateRange.from, "LLL dd, y")
                                        )
                                    ) : (
                                        <span>Pick a date range</span>
                                    )}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    initialFocus
                                    mode="range"
                                    defaultMonth={dateRange?.from}
                                    selected={dateRange}
                                    onSelect={setDateRange}
                                    numberOfMonths={2}
                                    disabled={(date) =>
                                        isBefore(date, new Date()) ||
                                        isEqual(date, new Date())
                                    }
                                />
                            </PopoverContent>
                        </Popover>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="reason">Reason</Label>
                        <Textarea
                            id="reason"
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            placeholder="Please explain the reason for your leave request..."
                            rows={3}
                            required
                        />
                    </div>

                    {error && (
                        <div className="text-sm font-medium text-destructive">{error}</div>
                    )}

                    <CardFooter className="px-0 pb-0 pt-4">
                        <Button type="submit" className="w-full">
                            Submit Leave Request
                        </Button>
                    </CardFooter>
                </form>
            </CardContent>
        </Card>
    );
};

export default LeaveRequestForm;
