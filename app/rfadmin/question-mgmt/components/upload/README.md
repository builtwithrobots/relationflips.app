# Bulk Question Upload Feature

**Status:** 🚧 **In Progress** - UI Complete, Parser & Backend Pending
**Created:** 2026-01-21
**Feature:** Upload questions in bulk via XLSX/XLS/CSV files

---

## 📦 **Required Dependencies**

Before the upload feature will work, install these packages:

```bash
npm install xlsx papaparse
npm install -D @types/papaparse
```

### Why These Libraries?

- **xlsx** (SheetJS): Industry-standard Excel file parser, handles .xlsx and .xls formats
- **papaparse**: Fast, reliable CSV parser with great TypeScript support

---

## ✅ **Completed Components**

### 1. UI Components (✅ Complete)
- **UploadTab** - Main upload workflow orchestration
- **FileUploadZone** - Drag & drop file upload with validation
- **TemplateDownloader** - Download XLSX/CSV templates (templates need generation logic)
- **ValidationPreview** - Preview table (needs full implementation)
- **StageApprovalModal** - Invalid stage handling (needs full implementation)
- **UploadSuccess** - Success feedback screen

### 2. Services (🚧 Pending Dependencies)
- **file-parser.ts** - File parsing service (needs xlsx & papaparse)
- **relationship-stage-validator.ts** - Stage validation against database

### 3. Type Definitions (✅ Complete)
- **types.ts** - All TypeScript interfaces

---

## 🔨 **To Be Implemented**

### 1. Install Dependencies
```bash
npm install xlsx papaparse
npm install -D @types/papaparse
```

### 2. Enable File Parsing
After installing dependencies, uncomment the implementation sections in:
- `file-parser.ts` - Lines marked with `/* Full implementation after installing... */`

### 3. Template Generation
Implement the template download functions in `template-downloader.tsx`:
- `handleDownloadXLSX()` - Generate XLSX with example row + instructions sheet
- `handleDownloadCSV()` - Generate CSV with example row

### 4. Backend API Endpoint
Create `/api/admin/questions/bulk-upload/route.ts` with:
- Accept array of questions
- Generate `combo_key` for each: `${foundation}_${vibe}_${player_number}_${directed ? 'dir' : 'univ'}_${timestamp}`
- Bulk insert to `questions` table
- Set metadata: `creation_source='bulk_upload'`, `generated_by='manual'`

### 5. Complete Validation Preview Table
Implement resizable table in `validation-preview.tsx` similar to `QuestionsTable.tsx` in build tab

### 6. Complete Stage Approval Modal
Implement stage mapping UI in `stage-approval-modal.tsx`:
- Show invalid stages with frequency count
- Dropdown to map each invalid stage to valid one
- Option to create new stages (admin only)

---

## 📋 **Field Specifications**

### Required Fields
| Field | Format | Example |
|-------|--------|---------|
| `question_text` | Text | "What values guide your decisions?" |
| `foundation` | lowercase_underscore | `trust` |
| `vibe` | lowercase | `chill`, `bold`, `wild` |
| `player_number` | lowercase | `couples`, `group`, `both` |
| `directed` | "true" or empty | `true` or blank |
| `template_if_directed` | Text with tokens | `[HOST], tell [GUEST]...` |
| `character_count` | Integer | `145` |
| `why_it_matters` | Text | "Trust builds safety..." |
| `book_recommendation` | Text | "Daring Greatly" |
| `amazon_link` | URL | `https://amazon.com/dp/...` |
| `relationship_stage` | Comma-separated | `universal` or `dating,serious` |
| `target_audience` | lowercase | `dating`, `social`, `professional` |

### Optional Fields
- `formula_number` - Integer
- `formula_name` - Text

### Auto-Generated Fields
- `combo_key` - Generated: `${foundation}_${vibe}_${player_number}_${directed ? 'dir' : 'univ'}_${timestamp}`
- `id` - UUID (database)
- `created_at` - Timestamp (database)
- `creation_source` - Set to `"bulk_upload"`
- `generated_by` - Set to `"manual"`
- `status` - Set to `"1"`

---

## 🎯 **Validation Rules**

### File Level
- Max file size: 5MB
- Max rows: 500 questions per upload
- Accepted formats: .xlsx, .xls, .csv

### Field Level
- All required fields must be present and non-empty
- `vibe` must be: `chill`, `bold`, or `wild`
- `player_number` must be: `couples`, `group`, or `both`
- `directed='true'` requires `template_if_directed`
- `character_count` must be positive integer
- `amazon_link` must be valid URL
- `relationship_stage` values must exist in database

### Stage Validation
- Parse comma-separated stages
- Check each against `relationship_stages` table
- If invalid stages found, show approval modal

---

## 🚀 **Next Steps (Priority Order)**

1. **Install Dependencies**
   ```bash
   npm install xlsx papaparse
   npm install -D @types/papaparse
   ```

2. **Test File Parsing**
   - Uncomment parser implementations
   - Test with sample XLSX and CSV files

3. **Implement Template Generator**
   - Create XLSX template with example + instructions
   - Create CSV template with example

4. **Build Backend API**
   - Create `/api/admin/questions/bulk-upload/route.ts`
   - Implement combo_key generation
   - Bulk insert logic

5. **Complete Preview Table**
   - Resizable columns
   - Error highlighting
   - Row editing capability

6. **Complete Stage Modal**
   - Stage mapping UI
   - Create new stage option

7. **End-to-End Testing**
   - Upload test files
   - Verify validation
   - Confirm database inserts

---

## 📝 **Notes**

- The feature follows the same patterns as the existing Build tab
- Uses existing relationship stage API endpoint
- Follows RelationFlips design system (coral/peach/teal palette)
- Mobile-responsive design
- All-or-nothing uploads (no partial uploads)

---

## 🔗 **Related Files**

- Main page: `app/rfadmin/question-mgmt/page.tsx`
- Build tab (similar flow): `app/rfadmin/question-mgmt/components/build-tab.tsx`
- Questions table (reference): `app/rfadmin/question-mgmt/components/build/results-preview-components/QuestionsTable.tsx`
- Stage selector (reference): `lib/components/relationship-stage-selector.tsx`
- Relationship stages API: `app/api/admin/relationship-stages/route.ts`
