# Script to safely delete old files after refactoring
# Run this ONLY after thorough testing!

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Delete Old Files - Refactoring Cleanup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Confirmation
Write-Host "⚠️  WARNING: This will delete 15 old files!" -ForegroundColor Yellow
Write-Host "Make sure you have:" -ForegroundColor Yellow
Write-Host "  1. Tested all new features thoroughly" -ForegroundColor Yellow
Write-Host "  2. Backed up your code (git commit)" -ForegroundColor Yellow
Write-Host "  3. Verified app works correctly" -ForegroundColor Yellow
Write-Host ""

$confirmation = Read-Host "Are you sure you want to delete old files? (Type 'YES' to confirm)"

if ($confirmation -ne "YES") {
    Write-Host "❌ Aborted. No files deleted." -ForegroundColor Red
    exit
}

Write-Host ""
Write-Host "🗑️  Deleting old files..." -ForegroundColor Yellow
Write-Host ""

# Counter
$deletedCount = 0
$errors = @()

# Function to safely delete a file
function Remove-FileIfExists {
    param($path)
    
    if (Test-Path $path) {
        try {
            Remove-Item $path -Force
            Write-Host "✓ Deleted: $path" -ForegroundColor Green
            $script:deletedCount++
        } catch {
            Write-Host "✗ Failed to delete: $path" -ForegroundColor Red
            $script:errors += $path
        }
    } else {
        Write-Host "⚠ Not found: $path" -ForegroundColor Yellow
    }
}

# Delete old page files
Write-Host "📄 Deleting old page files..." -ForegroundColor Cyan
Remove-FileIfExists "src\pages\posts\PostForm.jsx"
Remove-FileIfExists "src\pages\posts\PostDetail.jsx"
Remove-FileIfExists "src\pages\products\ProductForm.jsx"
Remove-FileIfExists "src\pages\products\ProductDetail.jsx"
Remove-FileIfExists "src\pages\todos\TodoForm.jsx"
Remove-FileIfExists "src\pages\todos\TodoDetail.jsx"

Write-Host ""
Write-Host "🔧 Deleting old hook files..." -ForegroundColor Cyan
Remove-FileIfExists "src\hooks\usePostsListPage.js"
Remove-FileIfExists "src\hooks\useProductsListPage.js"
Remove-FileIfExists "src\hooks\useTodosListPage.js"
Remove-FileIfExists "src\hooks\useList.js"
Remove-FileIfExists "src\hooks\useCrudForm.js"
Remove-FileIfExists "src\hooks\useCrudDetail.js"
Remove-FileIfExists "src\hooks\useDeleteItem.js"
Remove-FileIfExists "src\hooks\useToggleSort.js"
Remove-FileIfExists "src\hooks\useLocalPagination.js"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ Cleanup complete!" -ForegroundColor Green
Write-Host "   Deleted: $deletedCount files" -ForegroundColor Green

if ($errors.Count -gt 0) {
    Write-Host "   Errors: $($errors.Count) files" -ForegroundColor Red
    Write-Host ""
    Write-Host "Failed files:" -ForegroundColor Red
    $errors | ForEach-Object { Write-Host "  - $_" -ForegroundColor Red }
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "📝 Next steps:" -ForegroundColor Yellow
Write-Host "  1. Run: npm run build" -ForegroundColor White
Write-Host "  2. Test the app thoroughly" -ForegroundColor White
Write-Host "  3. Commit changes: git add . ; git commit -m 'chore: remove old CRUD files'" -ForegroundColor White
Write-Host ""
