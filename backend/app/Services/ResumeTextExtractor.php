<?php

namespace App\Services;

use Smalot\PdfParser\Parser as PdfParser;
use Illuminate\Support\Facades\Log;

class ResumeTextExtractor
{
    /**
     * Extract text from a resume file.
     *
     * @param  string $absolutePath  Full path to the stored file
     * @param  string $fileType      "pdf" or "docx"
     * @return string                Cleaned extracted text
     *
     * @throws \RuntimeException if extraction fails
     */
    public function extract(string $absolutePath, string $fileType): string
    {
        $raw = match (strtolower($fileType)) {
            'pdf'  => $this->extractFromPdf($absolutePath),
            'docx' => $this->extractFromDocx($absolutePath),
            default => throw new \RuntimeException("Unsupported file type: {$fileType}"),
        };

        return $this->cleanText($raw);
    }

    /**
     * Extract text from a PDF file using smalot/pdfparser.
     */
    public function extractFromPdf(string $path): string
    {
        $parser = new PdfParser();
        $pdf    = $parser->parseFile($path);

        $text = $pdf->getText();

        if (empty(trim($text))) {
            // Some PDFs have no extractable text (scanned images)
            Log::warning('PDF text extraction returned empty content', ['path' => basename($path)]);
            return '[No extractable text found. This may be a scanned PDF image.]';
        }

        return $text;
    }

    /**
     * Extract text from a DOCX file.
     *
     * A DOCX is a ZIP archive containing word/document.xml.
     * We use PHP's built-in ZipArchive + DOMDocument — no extra package needed.
     */
    public function extractFromDocx(string $path): string
    {
        $zip = new \ZipArchive();

        if ($zip->open($path) !== true) {
            throw new \RuntimeException('Unable to open DOCX file as a ZIP archive.');
        }

        $xmlContent = $zip->getFromName('word/document.xml');
        $zip->close();

        if ($xmlContent === false) {
            throw new \RuntimeException('word/document.xml not found inside DOCX.');
        }

        // Parse XML and extract text content
        $dom = new \DOMDocument();

        // Suppress malformed XML warnings
        libxml_use_internal_errors(true);
        $dom->loadXML($xmlContent);
        libxml_clear_errors();

        $paragraphs = [];

        // w:p = paragraph, w:t = text run, w:br = line break
        foreach ($dom->getElementsByTagNameNS('http://schemas.openxmlformats.org/wordprocessingml/2006/main', 'p') as $paragraph) {
            $paraText = '';
            foreach ($paragraph->childNodes as $child) {
                // w:r = run
                if ($child->localName === 'r') {
                    foreach ($child->childNodes as $runChild) {
                        if ($runChild->localName === 't') {
                            $paraText .= $runChild->nodeValue;
                        } elseif ($runChild->localName === 'br') {
                            $paraText .= "\n";
                        }
                    }
                }
                // w:hyperlink contains w:r elements
                if ($child->localName === 'hyperlink') {
                    foreach ($child->childNodes as $hChild) {
                        if ($hChild->localName === 'r') {
                            foreach ($hChild->childNodes as $tNode) {
                                if ($tNode->localName === 't') {
                                    $paraText .= $tNode->nodeValue;
                                }
                            }
                        }
                    }
                }
            }
            $paragraphs[] = $paraText;
        }

        $text = implode("\n", $paragraphs);

        if (empty(trim($text))) {
            Log::warning('DOCX text extraction returned empty content', ['path' => basename($path)]);
            return '[No extractable text found in this DOCX file.]';
        }

        return $text;
    }

    /**
     * Clean and normalize extracted text.
     *
     * - Remove null bytes
     * - Normalize Windows/Mac line endings to Unix
     * - Collapse 3+ consecutive blank lines to 2
     * - Trim leading/trailing whitespace per line
     * - Remove non-printable characters except tab/newline
     */
    public function cleanText(string $text): string
    {
        // Ensure valid UTF-8 encoding
        if (! mb_check_encoding($text, 'UTF-8')) {
            $text = mb_convert_encoding($text, 'UTF-8', 'UTF-8');
        }

        // Remove null bytes
        $text = str_replace("\0", '', $text);

        // Remove non-printable control characters except \t, \n, \r
        $cleaned = @preg_replace('/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/u', ' ', $text);
        if ($cleaned !== null) {
            $text = $cleaned;
        } else {
            // Non-regex fallback if PCRE UTF-8 fails
            $text = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', ' ', $text);
        }

        // Normalize line endings
        $text = str_replace(["\r\n", "\r"], "\n", $text);

        // Trim whitespace from each line
        $lines = array_map('rtrim', explode("\n", (string) $text));

        // Collapse 3+ consecutive blank lines to max 2
        $result     = [];
        $blankCount = 0;
        foreach ($lines as $line) {
            if (trim($line) === '') {
                $blankCount++;
                if ($blankCount <= 2) {
                    $result[] = '';
                }
            } else {
                $blankCount = 0;
                $result[]   = $line;
            }
        }

        return trim(implode("\n", $result));
    }
}
