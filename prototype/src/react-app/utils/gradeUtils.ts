export function getGradeColor(grade: string): string {
  const gradeColors: Record<string, string> = {
    'S': 'from-yellow-400 to-yellow-600',
    'A': 'from-green-400 to-green-600',
    'B': 'from-blue-400 to-blue-600',
    'C': 'from-purple-400 to-purple-600',
    'D': 'from-orange-400 to-orange-600',
    'F': 'from-red-400 to-red-600',
  };
  
  return gradeColors[grade.toUpperCase()] || 'from-gray-400 to-gray-600';
}

export function getGradeTextColor(grade: string): string {
  const gradeTextColors: Record<string, string> = {
    'S': 'text-yellow-900',
    'A': 'text-green-900',
    'B': 'text-blue-900',
    'C': 'text-purple-900',
    'D': 'text-orange-900',
    'F': 'text-red-900',
  };
  
  return gradeTextColors[grade.toUpperCase()] || 'text-gray-900';
}

export function sortProductsByGrade(products: any[]): any[] {
  const gradeOrder = ['S', 'A', 'B', 'C', 'D', 'F'];
  
  return [...products].sort((a, b) => {
    const gradeA = gradeOrder.indexOf(a.grade?.toUpperCase() || 'F');
    const gradeB = gradeOrder.indexOf(b.grade?.toUpperCase() || 'F');
    return gradeA - gradeB;
  });
}



