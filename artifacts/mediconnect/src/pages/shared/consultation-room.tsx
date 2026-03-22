import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { 
  useGetConsultation, 
  useCreatePayment, 
  useConfirmPayment, 
  useCompleteConsultation,
  useSendPrescription,
  useSendMedication,
  useUpdateMedicationStatus
} from "@workspace/api-client-react";
import { PageTransition, Card, Button, Badge, Input } from "@/components/ui-elements";
import { Video, Mic, MicOff, VideoOff, PhoneOff, CheckCircle2, Shield, Pill, FileText, Send, CreditCard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

export default function ConsultationRoom() {
  const [, params] = useRoute("/:role/consultation/:id");
  const [, setLocation] = useLocation();
  const { role } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const id = parseInt(params?.id || "0");
  const { data: consultation, isLoading } = useGetConsultation(id, { query: { enabled: !!id, refetchInterval: 3000 } });
  
  const payMutation = useCreatePayment();
  const confirmMutation = useConfirmPayment();
  const completeMutation = useCompleteConsultation();
  const prescribeMutation = useSendPrescription();
  const medMutation = useSendMedication();
  const updateMedMutation = useUpdateMedicationStatus();

  // Local UI State
  const [inCall, setInCall] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [vidOn, setVideoOn] = useState(true);
  const [prescriptionText, setPrescriptionText] = useState("");
  const [medsText, setMedsText] = useState("");
  const [activeTab, setActiveTab] = useState<'video' | 'prescriptions' | 'medications'>('video');

  const handlePayment = async () => {
    payMutation.mutate({ id }, {
      onSuccess: () => {
        // Immediate sandbox confirm
        confirmMutation.mutate({ id }, {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [`/api/consultations/${id}`] });
            toast({ title: "Payment Successful", description: "You can now join the call." });
          }
        });
      }
    });
  };

  const handleEndCall = () => {
    setInCall(false);
    if (role === 'doctor') {
      completeMutation.mutate({ id }, {
        onSuccess: () => queryClient.invalidateQueries({ queryKey: [`/api/consultations/${id}`] })
      });
    } else {
      setLocation('/patient/dashboard');
    }
  };

  const handleSendPrescription = (e: React.FormEvent) => {
    e.preventDefault();
    prescribeMutation.mutate({ id, data: { content: prescriptionText } }, {
      onSuccess: () => {
        setPrescriptionText("");
        queryClient.invalidateQueries({ queryKey: [`/api/consultations/${id}`] });
        toast({ title: "Prescription Sent" });
      }
    });
  };

  const handleSendMeds = (e: React.FormEvent) => {
    e.preventDefault();
    const list = medsText.split(',').map(s => s.trim()).filter(Boolean);
    medMutation.mutate({ id, data: { medications: list, pharmacyName: "MediConnect Rx" } }, {
      onSuccess: () => {
        setMedsText("");
        queryClient.invalidateQueries({ queryKey: [`/api/consultations/${id}`] });
        toast({ title: "Medication Ordered" });
      }
    });
  };

  if (isLoading || !consultation) return <div className="p-8 text-center flex justify-center"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>;

  // Render Waiting/Payment State for Patient
  if (role === 'patient' && consultation.status === 'accepted' && consultation.paymentStatus !== 'paid') {
    return (
      <PageTransition className="max-w-2xl mx-auto mt-12">
        <Card className="p-12 text-center shadow-xl">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-display font-bold mb-4">Request Accepted!</h2>
          <p className="text-muted-foreground mb-8 text-lg">Dr. {consultation.doctor?.name} is ready to see you.</p>
          
          <div className="bg-secondary/50 p-6 rounded-2xl mb-8 text-left border border-border">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><CreditCard className="w-5 h-5"/> Payment Required</h3>
            <div className="flex justify-between items-center pb-4 border-b">
              <span className="text-muted-foreground">Consultation Fee</span>
              <span className="font-bold">${consultation.doctor?.consultationFee || 50}.00</span>
            </div>
            <div className="flex justify-between items-center pt-4">
              <span className="font-bold">Total</span>
              <span className="font-bold text-xl">${consultation.doctor?.consultationFee || 50}.00</span>
            </div>
          </div>

          <Button size="lg" className="w-full text-lg h-14" onClick={handlePayment} isLoading={payMutation.isPending || confirmMutation.isPending}>
            Pay Securely (Sandbox)
          </Button>
        </Card>
      </PageTransition>
    );
  }

  // Render Waiting for Patient Payment (Doctor Side)
  if (role === 'doctor' && consultation.status === 'accepted' && consultation.paymentStatus !== 'paid') {
    return (
      <PageTransition className="max-w-2xl mx-auto mt-12 text-center">
        <Card className="p-12">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6" />
          <h2 className="text-2xl font-bold mb-2">Waiting for Patient Payment</h2>
          <p className="text-muted-foreground">The room will open automatically once the patient completes payment.</p>
        </Card>
      </PageTransition>
    );
  }

  // Active Room UI
  return (
    <PageTransition className="max-w-7xl mx-auto h-[calc(100vh-8rem)] flex flex-col md:flex-row gap-6">
      
      {/* Video Area */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="flex items-center justify-between bg-white px-6 py-4 rounded-2xl shadow-sm border border-border">
          <div className="flex items-center gap-3">
            <Badge variant={consultation.status === 'completed' ? 'default' : 'success'} className="px-3 py-1">
              <div className={`w-2 h-2 rounded-full mr-2 ${consultation.status === 'completed' ? 'bg-gray-400' : 'bg-green-500 animate-pulse'}`}></div>
              {consultation.status === 'completed' ? 'Completed' : 'Live Consultation'}
            </Badge>
            <span className="font-bold text-foreground">
              {role === 'doctor' ? `Patient: ${consultation.patient?.name}` : `Dr. ${consultation.doctor?.name}`}
            </span>
          </div>
        </div>

        <Card className="flex-1 bg-gray-900 border-0 overflow-hidden relative shadow-2xl flex flex-col">
          {inCall ? (
            <div className="flex-1 relative">
              {/* Mock Remote Video */}
              <div className="absolute inset-0 flex items-center justify-center bg-gray-800">
                <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80" alt="Remote" className="w-full h-full object-cover opacity-60" />
                <span className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded-lg text-sm backdrop-blur-md">
                  {role === 'doctor' ? consultation.patient?.name : `Dr. ${consultation.doctor?.name}`}
                </span>
              </div>
              
              {/* Mock Local Video */}
              <div className="absolute top-4 right-4 w-48 aspect-[3/4] bg-gray-700 rounded-xl overflow-hidden shadow-2xl border-2 border-white/20">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" alt="Local" className="w-full h-full object-cover" />
                {!vidOn && <div className="absolute inset-0 bg-black/80 flex items-center justify-center"><VideoOff className="text-white w-8 h-8" /></div>}
              </div>

              {/* Controls */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/60 backdrop-blur-xl p-3 rounded-full border border-white/10">
                <button onClick={() => setMicOn(!micOn)} className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${micOn ? 'bg-white/20 hover:bg-white/30 text-white' : 'bg-red-500 text-white'}`}>
                  {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                </button>
                <button onClick={() => setVideoOn(!vidOn)} className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${vidOn ? 'bg-white/20 hover:bg-white/30 text-white' : 'bg-red-500 text-white'}`}>
                  {vidOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </button>
                <button onClick={handleEndCall} className="w-16 h-12 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center transition-colors shadow-lg shadow-red-500/20">
                  <PhoneOff className="w-6 h-6" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
              <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mb-6">
                <Video className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Ready to join?</h3>
              <p className="text-gray-400 mb-8 max-w-md">Ensure your camera and microphone are working properly before joining the secure room.</p>
              {consultation.status !== 'completed' ? (
                <Button size="lg" className="px-12 bg-green-500 hover:bg-green-600 border-0 text-white" onClick={() => setInCall(true)}>
                  Join Call
                </Button>
              ) : (
                <div className="text-gray-400 font-medium">Consultation Ended</div>
              )}
            </div>
          )}
        </Card>
      </div>

      {/* Tools / Clinical Panel */}
      <div className="w-full md:w-96 flex flex-col bg-white rounded-2xl shadow-sm border border-border overflow-hidden h-[500px] md:h-auto">
        <div className="flex border-b border-border bg-secondary/30">
          <button className={`flex-1 py-4 text-sm font-bold border-b-2 transition-colors ${activeTab === 'video' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`} onClick={() => setActiveTab('video')}>Info</button>
          <button className={`flex-1 py-4 text-sm font-bold border-b-2 transition-colors ${activeTab === 'prescriptions' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`} onClick={() => setActiveTab('prescriptions')}>Rx</button>
          <button className={`flex-1 py-4 text-sm font-bold border-b-2 transition-colors ${activeTab === 'medications' ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`} onClick={() => setActiveTab('medications')}>Meds</button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 bg-background">
          {activeTab === 'video' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Chief Complaint</h4>
                <div className="p-3 bg-secondary rounded-xl text-sm">{consultation.symptoms}</div>
              </div>
              {consultation.notes && (
                <div>
                  <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Patient Notes</h4>
                  <div className="p-3 bg-secondary/50 border border-border rounded-xl text-sm">{consultation.notes}</div>
                </div>
              )}
              <div className="flex items-center gap-2 text-sm text-green-600 font-medium p-3 bg-green-50 rounded-xl">
                <Shield className="w-4 h-4" /> End-to-end encrypted room
              </div>
            </div>
          )}

          {activeTab === 'prescriptions' && (
            <div className="space-y-4 h-full flex flex-col">
              <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                {consultation.prescriptions?.map(p => (
                  <div key={p.id} className="p-3 border border-border rounded-xl bg-white shadow-sm">
                    <div className="flex items-center gap-2 mb-2 text-primary font-bold text-sm">
                      <FileText className="w-4 h-4" /> Prescription
                    </div>
                    <p className="text-sm whitespace-pre-wrap">{p.content}</p>
                  </div>
                ))}
                {(!consultation.prescriptions || consultation.prescriptions.length === 0) && (
                  <div className="text-center text-muted-foreground text-sm mt-8">No prescriptions yet.</div>
                )}
              </div>
              
              {role === 'doctor' && consultation.status !== 'completed' && (
                <form onSubmit={handleSendPrescription} className="mt-auto pt-4 border-t border-border">
                  <textarea 
                    value={prescriptionText}
                    onChange={(e) => setPrescriptionText(e.target.value)}
                    placeholder="Write prescription..."
                    className="w-full text-sm p-3 border border-border rounded-xl resize-none mb-2 focus:ring-2 focus:ring-primary outline-none"
                    rows={3}
                  />
                  <Button type="submit" className="w-full h-10" disabled={!prescriptionText.trim()} isLoading={prescribeMutation.isPending}>
                    <Send className="w-4 h-4 mr-2" /> Send Rx
                  </Button>
                </form>
              )}
            </div>
          )}

          {activeTab === 'medications' && (
            <div className="space-y-4 h-full flex flex-col">
              <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                {consultation.medications?.map(m => (
                  <div key={m.id} className="p-3 border border-border rounded-xl bg-white shadow-sm">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2 text-accent font-bold text-sm">
                        <Pill className="w-4 h-4" /> Order
                      </div>
                      <Badge variant="outline" className="capitalize text-xs">{m.deliveryStatus}</Badge>
                    </div>
                    <div className="text-sm font-medium">{m.medications.join(", ")}</div>
                    
                    {role === 'doctor' && m.deliveryStatus !== 'delivered' && (
                      <div className="mt-3 pt-3 border-t flex gap-2">
                        <select 
                          className="text-xs border rounded px-2 flex-1"
                          value={m.deliveryStatus}
                          onChange={(e) => updateMedMutation.mutate({ id, medId: m.id, data: { deliveryStatus: e.target.value as any } }, {
                            onSuccess: () => queryClient.invalidateQueries({ queryKey: [`/api/consultations/${id}`] })
                          })}
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                        </select>
                      </div>
                    )}
                  </div>
                ))}
                {(!consultation.medications || consultation.medications.length === 0) && (
                  <div className="text-center text-muted-foreground text-sm mt-8">No medications ordered.</div>
                )}
              </div>
              
              {role === 'doctor' && consultation.status !== 'completed' && (
                <form onSubmit={handleSendMeds} className="mt-auto pt-4 border-t border-border">
                  <Input 
                    placeholder="Meds (comma separated)" 
                    value={medsText}
                    onChange={(e) => setMedsText(e.target.value)}
                    className="mb-2 h-10 text-sm"
                  />
                  <Button type="submit" className="w-full h-10 bg-accent hover:bg-accent/90 border-0 text-white" disabled={!medsText.trim()} isLoading={medMutation.isPending}>
                    <Send className="w-4 h-4 mr-2" /> Order Meds
                  </Button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
