import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export function EMICalculator() {
  const [amountInput, setAmountInput] = useState<string>('500000');
  const [rateInput, setRateInput] = useState<string>('10.5');
  const [tenureInput, setTenureInput] = useState<string>('5');
  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);

  const amount = Number(amountInput) || 0;
  const rate = Number(rateInput) || 0;
  const tenure = Number(tenureInput) || 0;

  useEffect(() => {
    const r = rate / 12 / 100;
    const n = tenure * 12;
    const emiValue = (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    
    const totalPay = emiValue * n;
    const totalInt = totalPay - amount;

    setEmi(Math.round(emiValue));
    setTotalInterest(Math.round(totalInt));
    setTotalPayment(Math.round(totalPay));
  }, [amount, rate, tenure]);

  const data = [
    { name: 'Principal Amount', value: amount },
    { name: 'Total Interest', value: totalInterest },
  ];

  const COLORS = ['#0f172a', '#3b82f6'];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-[800px] mx-auto mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">
            Strategic <span className="text-primary">Financial Planning</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Utilize our advanced EMI calculator to project your monthly commitments and make informed borrowing decisions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-10">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <Label className="text-lg font-semibold">Loan Amount (₹)</Label>
                <div className="w-32">
                  <Input 
                    type="number" 
                    value={amountInput} 
                    onChange={(e) => setAmountInput(e.target.value)}
                    className="text-right font-bold"
                  />
                </div>
              </div>
              <Slider
                value={[amount]}
                min={100000}
                max={10000000}
                step={50000}
                onValueChange={(val) => {
                  if (val && val[0] !== undefined) {
                    setAmountInput(val[0].toString());
                  }
                }}
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>1L</span>
                <span>1Cr</span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <Label className="text-lg font-semibold">Interest Rate (%)</Label>
                <div className="w-32">
                  <Input 
                    type="number" 
                    value={rateInput} 
                    step="0.1"
                    onChange={(e) => setRateInput(e.target.value)}
                    className="text-right font-bold"
                  />
                </div>
              </div>
              <Slider
                value={[rate]}
                min={5}
                max={20}
                step={0.1}
                onValueChange={(val) => {
                  if (val && val[0] !== undefined) {
                    setRateInput(val[0].toString());
                  }
                }}
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>5%</span>
                <span>20%</span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <Label className="text-lg font-semibold">Loan Tenure (Years)</Label>
                <div className="w-32">
                  <Input 
                    type="number" 
                    value={tenureInput} 
                    onChange={(e) => setTenureInput(e.target.value)}
                    className="text-right font-bold"
                  />
                </div>
              </div>
              <Slider
                value={[tenure]}
                min={1}
                max={30}
                step={1}
                onValueChange={(val) => {
                  if (val && val[0] !== undefined) {
                    setTenureInput(val[0].toString());
                  }
                }}
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>1 Year</span>
                <span>30 Years</span>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            <Card className="bg-primary text-primary-foreground overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
              <CardHeader>
                <CardTitle className="text-primary-foreground/80 font-medium">Monthly EMI</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-5xl font-bold">₹{emi.toLocaleString('en-IN')}</div>
              </CardContent>
            </Card>

            <div className="grid sm:grid-cols-2 gap-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Interest</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹{totalInterest.toLocaleString('en-IN')}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Payment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹{totalPayment.toLocaleString('en-IN')}</div>
                </CardContent>
              </Card>
            </div>

            <div className="h-[300px] mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-8 text-sm font-medium">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#0f172a]" />
                  Principal
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#3b82f6]" />
                  Interest
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
