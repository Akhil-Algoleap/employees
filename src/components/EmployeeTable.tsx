import type { Employee } from '../types';
import { Pencil, Trash2, Plus, Search, User } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { EmployeeForm } from './EmployeeForm';

export function EmployeeTable({ initialEmployees }: { initialEmployees: Employee[] }) {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [formOpen, setFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');

  const refreshData = async () => {
    const { data } = await supabase.from('employees').select('*').order('created_at', { ascending: false });
    if (data) setEmployees(data);
    setFormOpen(false);
  };

  const handleOpenForm = (employee?: Employee) => {
    setEditingEmployee(employee);
    setFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to remove this employee? They will lose access to the Knowledge Hub.')) {
      await supabase.from('employees').delete().eq('id', id);
      refreshData();
    }
  };

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    emp.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Employee Directory</h1>
          <p className="text-slate-500 mt-2 font-medium">Manage platform access for Algoleap Knowledge Hub.</p>
        </div>
        
        <div className="flex w-full md:w-auto gap-4">
          <div className="relative flex-grow md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search employees..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl pl-11 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#3A7D44]/10 focus:border-[#3A7D44] transition-all placeholder:text-slate-400 shadow-sm"
            />
          </div>
          <button 
            onClick={() => handleOpenForm()} 
            className="bg-[#3A7D44] hover:bg-[#2E6336] text-white px-6 py-2.5 rounded-xl flex items-center gap-2 font-bold transition-all shadow-lg shadow-[#3A7D44]/20"
          >
            <Plus className="h-5 w-5" /> Add Employee
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[11px] font-bold tracking-widest">
              <tr>
                <th className="px-8 py-5">Employee</th>
                <th className="px-8 py-5">Email</th>
                <th className="px-8 py-5">Added On</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEmployees.map(emp => (
                <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-xl bg-[#3A7D44]/10 flex items-center justify-center text-[#3A7D44] border border-[#3A7D44]/10 font-bold">
                        <User className="h-5 w-5" />
                      </div>
                      <div className="font-bold text-slate-900">{emp.name}</div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-slate-600 font-medium">{emp.email}</td>
                  <td className="px-8 py-5 text-slate-500 font-medium">
                    {new Date(emp.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <button onClick={() => handleOpenForm(emp)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => handleDelete(emp.id)} className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors" title="Delete">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-8 py-16 text-center text-slate-500 italic font-medium">
                    {searchQuery ? 'No employees match your search.' : 'No employees found. Click "Add Employee" to get started.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <EmployeeForm 
        isOpen={formOpen} 
        onClose={() => setFormOpen(false)} 
        employee={editingEmployee} 
        onSuccess={refreshData} 
      />
    </div>
  );
}
